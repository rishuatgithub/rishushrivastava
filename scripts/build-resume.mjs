// Renders resume/resume.html to PDF with a locally installed Chrome.
//
//   npm run resume
//     Writes the public copy to public/Rishu_Shrivastava_Resume.pdf.
//
//   RESUME_PRIVATE_DETAILS="extra contact line" npm run resume -- ~/Documents/resume.pdf
//     Writes an application copy with those details. It must be saved outside this repository.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve, isAbsolute } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const publicPdf = join(root, 'public/Rishu_Shrivastava_Resume.pdf');
const details = process.env.RESUME_PRIVATE_DETAILS?.trim();
const output = process.argv[2] ? resolve(process.argv[2]) : publicPdf;

const fromRoot = relative(root, output);
const insideRepo = !fromRoot.startsWith('..') && !isAbsolute(fromRoot);
if (details && insideRepo) {
  console.error('Refusing to write private details inside the repository. Pass an output path outside it.');
  process.exit(1);
}

const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find(path => path && existsSync(path));
if (!chrome) {
  console.error('Chrome was not found. Set CHROME_PATH to its executable.');
  process.exit(1);
}

const escapeHtml = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const marker = '<!-- PRIVATE_DETAILS -->';
const source = readFileSync(join(root, 'resume/resume.html'), 'utf8');
if (!source.includes(marker)) throw new Error(`resume.html is missing ${marker}`);
const html = source.replace(marker, () => details ? `<p class="contact">${escapeHtml(details)}</p>` : '');

const work = mkdtempSync(join(tmpdir(), 'resume-'));
try {
  const page = join(work, 'resume.html');
  writeFileSync(page, html);
  execFileSync(chrome, [
    '--headless', '--disable-gpu', '--no-first-run', `--user-data-dir=${join(work, 'profile')}`,
    '--no-pdf-header-footer', '--virtual-time-budget=10000', `--print-to-pdf=${output}`, pathToFileURL(page).href,
  ], { stdio: 'ignore', timeout: 60_000 });
  console.log(`Wrote ${output}`);
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
