import { Fragment } from 'react';

/** Text cut into words on the server, with real spaces between them, so it reads and copies as one sentence.
 *  "\n" in the text starts a new line. */
export function Words({ text, className, attr, from = 0 }: { text: string; className?: string; attr?: 'data-w'; from?: number }) {
  let i = from;
  return text.split('\n').map((line, l) => (
    <Fragment key={l}>
      {l > 0 && <>{' '}<br /></>}
      {line.split(' ').map((w, k) => (
        <Fragment key={k}>
          {k > 0 && ' '}
          <span className={className} {...(attr ? { [attr]: '' } : {})} style={className === 'hero-word' ? ({ '--i': i++ } as React.CSSProperties) : undefined}>{w}</span>
        </Fragment>
      ))}
    </Fragment>
  ));
}
