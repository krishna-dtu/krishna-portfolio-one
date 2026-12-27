'use client';

import { useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';
import { messageSchema, draft } from '@/lib/contact';
import { profile } from '@/data/profile';

const enabled = process.env.NEXT_PUBLIC_MAIL_ENABLED === 'true';
export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState('');
  const [backup, setBackup] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const parsed = messageSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) {
      setNotice('Check your name, email and message. Write at least five characters.');
      return;
    }
    const url = draft(parsed.data);
    if (!enabled) {
      setNotice('Send the draft in your email app. You can also copy my address above.');
      window.location.href = url;
      return;
    }
    setPending(true);
    setNotice('');
    setBackup('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
        signal: AbortSignal.timeout(14000),
      });
      if (!res.ok || (await res.json()).accepted !== true) throw new Error('Unconfirmed');
      form.reset();
      setNotice('The email service accepted your message. Thank you.');
    } catch {
      setNotice('Delivery could not be confirmed. Your message is still here.');
      setBackup(url);
    } finally {
      setPending(false);
    }
  }
  return (
    <form
      className="contactForm"
      onSubmit={submit}
      onInput={() => {
        setNotice('');
        setBackup('');
      }}
      action={'mailto:' + profile.email}
      method="post"
      encType="text/plain"
    >
      <div className="formPair">
        <label>
          Your name
          <input name="name" autoComplete="name" required maxLength={90} disabled={pending} />
        </label>
        <label>
          Email address
          <input
            name="email"
            autoComplete="email"
            type="email"
            required
            maxLength={254}
            disabled={pending}
          />
        </label>
      </div>
      <label>
        Message
        <textarea
          rows={3}
          name="message"
          maxLength={2000}
          minLength={5}
          required
          disabled={pending}
        />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />
      <div className="flex flex-wrap items-center gap-4">
        <button className="pill solid" type="submit" disabled={pending}>
          <Mail size={17} />
          {enabled ? (pending ? 'Sending…' : 'Send message') : 'Open email draft'}
        </button>
        {!enabled && <small>Send from your own email app.</small>}
      </div>
      <div className="formNote" role="status">
        {notice}{' '}
        {backup && (
          <a className="underline" href={backup}>
            Open email draft
          </a>
        )}
      </div>
    </form>
  );
}
