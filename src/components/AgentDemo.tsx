import { useState } from 'react';

const START = { process: 1, alive: true, approved: false, note: 'The agent wants to refund an order. It is waiting for you.' };

// A simulation of LangBraid's behaviour: the journal outlives the process, so work is resumed and not repeated.
export default function AgentDemo() {
  const [run, setRun] = useState(START);
  const name = `Process ${run.process}`;
  const journal = ['Model call: refund the order', 'Approval requested', ...(run.approved ? ['Approved by you', 'Tool call: refund sent'] : [])];

  const approve = () => setRun({ ...run, approved: true, note: 'Refund sent. Now crash it and see whether the customer is paid twice.' });
  const crash = () => setRun({ ...run, alive: false, note: `${name} is gone. The journal is not.` });
  const resume = () => setRun({
    ...run, process: run.process + 1, alive: true,
    note: run.approved ? `Process ${run.process + 1} read the journal. The refund is already there, so it was not sent again.` : `Process ${run.process + 1} read the journal and is waiting for the same approval.`,
  });

  return (
    <div className="demo">
      <div className="demo-head"><h4>Try to break an agent</h4><span>Simulation</span></div>
      <dl>
        <div><dt>Running in</dt><dd className={run.alive ? '' : 'is-down'}>{run.alive ? name : 'Crashed'}</dd></div>
        <div><dt>Refunds sent</dt><dd>{run.approved ? 1 : 0}</dd></div>
      </dl>
      <ol aria-label="Journal">{journal.map(entry => <li key={entry}>{entry}</li>)}</ol>
      <p className="demo-note" aria-live="polite">{run.note}</p>
      <div className="demo-actions">
        <button type="button" onClick={approve} disabled={!run.alive || run.approved}>Approve refund</button>
        {run.alive ? <button type="button" className="danger" onClick={crash}>Crash the process</button> : <button type="button" onClick={resume}>Resume elsewhere</button>}
        <button type="button" className="quiet" onClick={() => setRun(START)}>Start again</button>
      </div>
    </div>
  );
}
