'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { z } from 'zod';
import type { SiteSettings } from '@/lib/keystatic';
import { HeaderMark } from '@/components/chrome/HeaderMark';
import { ArcHeading } from '@/components/primitives/ArcHeading';
import { PerforatedTag } from '@/components/primitives/PerforatedTag';
import styles from './ContactView.module.css';

const clientSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(120),
  company: z.string().trim().max(120).optional().default(''),
  phone: z.string().trim().max(40).optional().default(''),
  email: z.string().trim().email('Please enter a valid email'),
  message: z.string().trim().min(5, 'Please write a short message (min 5 chars)').max(4000),
  website: z.string().optional().default(''),
});

export function ContactView({ settings }: { settings: SiteSettings }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    const fd = new FormData(e.currentTarget);
    const raw = {
      name: String(fd.get('name') ?? ''),
      company: String(fd.get('company') ?? ''),
      phone: String(fd.get('phone') ?? ''),
      email: String(fd.get('email') ?? ''),
      message: String(fd.get('message') ?? ''),
      website: String(fd.get('website') ?? ''), // honeypot
    };

    const parsed = clientSchema.safeParse(raw);
    if (!parsed.success) {
      setStatus('error');
      setErrorMsg(parsed.error.issues[0]?.message ?? 'Please check the required fields.');
      return;
    }

    const payload = parsed.data;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setStatus('error');
        setErrorMsg(json.error ?? 'Could not send message. Please try again.');
        return;
      }
      setStatus('sent');
      e.currentTarget.reset();
    } catch {
      setStatus('error');
      setErrorMsg('Network error. Please try again.');
    }
  }

  return (
    <section className={`${styles.page} paper-texture`}>
      <HeaderMark brandName={settings.name} cornerCaption={settings.cornerCaption} />

      <div className={styles.hero}>
        <PerforatedTag text="SAY HELLO" bg="var(--ink)" ink="var(--lime)" tiltDeg={-2} />
        <ArcHeading text="GET IN TOUCH" preset="contact" as="h1" revealMode="hero" className={styles.title} />
        <div className={styles.stickyNote}>
          <img src="/textures/tape-1.svg" alt="" className={styles.stickyTape} aria-hidden="true" />
          <p>Always up for bold ideas, 3D experiments, and good coffee.</p>
        </div>
      </div>

      <motion.div
        className={styles.sheet}
        initial={{ y: 24, opacity: 0.95 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45 }}
      >
        <div className={`${styles.punchedTop} perforated-top`} aria-hidden="true" />

        <form onSubmit={onSubmit} className={styles.form} noValidate>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="sr-only" aria-hidden="true" />

          <div className={styles.fieldsGrid}>
            <label className={styles.field}>
              <span>NAME *</span>
              <input name="name" type="text" required placeholder="Your name" />
            </label>
            <label className={styles.field}>
              <span>COMPANY</span>
              <input name="company" type="text" placeholder="Studio or brand" />
            </label>
            <label className={styles.field}>
              <span>PHONE</span>
              <input name="phone" type="tel" placeholder="+1 555 000 0000" />
            </label>
            <label className={styles.field}>
              <span>EMAIL *</span>
              <input name="email" type="email" required placeholder="you@domain.com" />
            </label>
            <label className={`${styles.field} ${styles.messageField}`}>
              <span>MESSAGE *</span>
              <textarea name="message" required rows={4} placeholder="Tell me about your project..." />
            </label>
          </div>

          <button type="submit" disabled={status === 'sending'} className={styles.sendBtn}>
            {status === 'sending' ? 'SENDING...' : status === 'sent' ? 'SENT!' : 'SEND'}
          </button>
        </form>

        {status === 'error' && (
          <p className={styles.feedbackError} role="alert">
            {errorMsg}
          </p>
        )}
        {status === 'sent' && (
          <p className={styles.feedbackSuccess} role="status">
            Thanks! Your note stuck—I will reply soon.
          </p>
        )}

        <div className={styles.directLinks}>
          {settings.email && (
            <a href={`mailto:${settings.email}`} className={styles.directLink}>
              {settings.email}
            </a>
          )}
          {settings.phone && (
            <a href={`tel:${settings.phone.replace(/\s+/g, '')}`} className={styles.directLink}>
              {settings.phone}
            </a>
          )}
        </div>
      </motion.div>
    </section>
  );
}
