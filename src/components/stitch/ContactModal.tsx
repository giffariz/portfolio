'use client';

import { FormEvent, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { PORTFOLIO_EMAIL } from '@/components/stitch/portfolio-data';
import { usePresence } from './usePresence';
import { useOverlayA11y } from './useOverlayA11y';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const { mounted, closing } = usePresence(isOpen, 150);
  const panelRef = useOverlayA11y(mounted, onClose);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'opened'>('idle');

  const handleClose = () => {
    onClose();
    window.setTimeout(() => setStatus('idle'), 200);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = `Project enquiry from ${name.trim()}`;
    const body = [`Name: ${name.trim()}`, '', message.trim()].join('\n');

    window.location.href = `mailto:${PORTFOLIO_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setStatus('opened');
  };

  if (!mounted) return null;

  return (
    <div
      onClick={handleClose}
      className={`fixed inset-0 z-50 bg-light-scrim/70 flex items-center justify-center p-gutter-md md:p-gutter-lg ${
        closing ? 'stitch-backdrop-out' : 'stitch-backdrop-in'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contactModalTitle"
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className={`bg-ice-blue text-midnight-navy border-2 border-midnight-navy rounded-[32px] max-w-md w-full max-h-[calc(100dvh-2rem)] overflow-y-auto p-6 md:p-8 flex flex-col gap-gutter-md shadow-xl focus:outline-none ${
          closing ? 'stitch-panel-out' : 'stitch-panel-in'
        }`}
      >
        <div className="flex items-start justify-between gap-gutter-md">
          <h3
            id="contactModalTitle"
            className="font-headline text-headline-md text-midnight-navy"
          >
            Tell Me Your Idea
          </h3>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close contact dialog"
            className="w-9 h-9 rounded-full border-2 border-midnight-navy inline-flex items-center justify-center hover:bg-light-surface-container-high transition-colors shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-midnight-navy cursor-pointer"
          >
            <X className="w-4 h-4 text-midnight-navy" aria-hidden="true" />
          </button>
        </div>

        <p className="font-body text-body-sm text-midnight-navy/85">
          Write the brief here — sending opens your mail app with the message ready
          for {PORTFOLIO_EMAIL}.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <input
            type="text"
            required
            data-autofocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            aria-label="Your name"
            className="w-full rounded-[16px] border-2 border-midnight-navy bg-ice-blue px-4 py-2.5 font-body text-body-md text-midnight-navy placeholder:text-midnight-navy/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-midnight-navy"
          />
          <textarea
            rows={3}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="What are we building?"
            aria-label="Project details"
            className="w-full rounded-[16px] border-2 border-midnight-navy bg-ice-blue px-4 py-2.5 font-body text-body-md text-midnight-navy placeholder:text-midnight-navy/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-midnight-navy"
          />

          {status === 'opened' && (
            <p
              role="status"
              className="font-body text-body-sm text-midnight-navy bg-chartreuse/25 border border-midnight-navy/25 rounded-[16px] px-3 py-2"
            >
              Your mail app should be opening with the message ready. If nothing
              happens, write to{' '}
              <a
                href={`mailto:${PORTFOLIO_EMAIL}`}
                className="underline underline-offset-2 font-medium"
              >
                {PORTFOLIO_EMAIL}
              </a>
              .
            </p>
          )}

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-chartreuse text-on-chartreuse border-2 border-midnight-navy px-6 py-3 font-label text-label-lg whitespace-nowrap transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-80 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-midnight-navy cursor-pointer"
          >
            {status === 'opened' && (
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{status === 'opened' ? 'Open Mail App Again' : 'Send via Email'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
