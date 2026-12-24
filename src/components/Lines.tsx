import { Fragment } from 'react';

/** Text with "\n" where a new line should start on wide screens */
export function Lines({ text }: { text: string }) {
  return text.split('\n').map((l, i) => <Fragment key={l}>{i > 0 && <> <br className="wide-only" /></>}{l}</Fragment>);
}
