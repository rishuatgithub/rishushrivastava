import { MODEL, cleanQuery } from './facts';

type Embed = (question: string) => Promise<ArrayLike<number>>;
let loading: Promise<Embed> | null = null;

// Loaded only when a visitor types a question. The question itself is never sent anywhere.
export function loadModel(onProgress: (percent: number) => void) {
  loading ??= import('@huggingface/transformers').then(async ({ pipeline, env }) => {
    env.allowLocalModels = false;
    const embed = await pipeline('feature-extraction', MODEL, {
      dtype: 'q8',
      progress_callback: info => { if (info.status === 'progress' && info.file.endsWith('.onnx')) onProgress(Math.round(info.progress)); },
    });
    return async (question: string) => (await embed(cleanQuery(question), { pooling: 'mean', normalize: true })).data as Float32Array;
  }).catch(error => { loading = null; throw error; });
  return loading;
}
