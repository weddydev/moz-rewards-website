'use client';
import { useActionState, useEffect, useId, useRef, type ReactNode } from 'react';
import { sendRequest, type FormKind, type FormState } from '@/lib/request';
import { Ingot } from './Ingot';
import { Turnstile } from './Turnstile';

export type Field = { name: string; label: string; kind?: 'text' | 'select' | 'area'; options?: { value: string; name: string }[]; auto?: string; pair?: boolean };

/** Works before JavaScript loads: it is an ordinary form posted to the server. What was typed is kept when something is wrong. */
export function RequestForm({ kind, fields, button, thanks, head }: { kind: FormKind; fields: Field[]; button: string; thanks: { title: string; text: string }; head?: ReactNode }) {
  const [state, action, busy] = useActionState<FormState, FormData>(sendRequest, {});
  const id = useId(), form = useRef<HTMLFormElement>(null), done = useRef<HTMLHeadingElement>(null);

  useEffect(() => { if (state.errors) form.current?.querySelector<HTMLElement>('[aria-invalid=true]')?.focus(); if (state.ok) done.current?.focus(); }, [state]);
  if (state.ok) return <div className="form__thanks" role="status"><Ingot levels={[100]} sizes="210px" /><h2 ref={done} tabIndex={-1}>{thanks.title}</h2><p>{thanks.text}</p></div>;

  const one = (f: Field) => {
    const error = state.errors?.[f.name], common = { id: id + f.name, name: f.name, defaultValue: state.values?.[f.name] ?? '', 'aria-invalid': error ? true : undefined, 'aria-describedby': error ? `${id}${f.name}e` : undefined, autoComplete: f.auto };
    return (
      <div key={f.name} className="field">
        <label htmlFor={id + f.name}>{f.label}</label>
        {f.kind === 'select' ? <select {...common} key={common.defaultValue}><option value="" disabled>Choose one</option>{f.options!.map((o) => <option key={o.value} value={o.value}>{o.name}</option>)}</select>
          : f.kind === 'area' ? <textarea {...common} maxLength={1000} /> : <input {...common} type="text" maxLength={160} />}
        {error && <p id={`${id}${f.name}e`} className="field__error">{error}</p>}
      </div>
    );
  };
  const pairs = fields.filter((f) => f.pair), rest = fields.filter((f) => !f.pair);
  return (
    <>
      {head}
      <form ref={form} action={action} className="form" noValidate>
        {state.fail && <p className="form__fail" role="alert">{state.fail}</p>}
        {pairs.length > 0 && <div className="form__pair">{pairs.map(one)}</div>}
        {rest.map(one)}
        <input type="hidden" name="kind" value={kind} />
        <div className="form__trap" aria-hidden><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <Turnstile attempt={state} />
        <button type="submit" className="btn btn-gold" disabled={busy}>{busy ? 'Sending' : button}</button>
      </form>
    </>
  );
}
