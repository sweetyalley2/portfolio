import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  Mail,
  Send,
  Copy,
  Check,
  MapPin,
  ArrowUpRight,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || '';
const RECIPIENT_EMAIL = 'sweetyalley2@gmail.com';
const PORTFOLIO_SOURCE = 'https://sweety-alley-portfolio.vercel.app/';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const isSubmittingRef = useRef(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setSubmitStatus('error');
      setFeedbackMessage('Please fill in your name, email address, and message before sending.');
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setSubmitStatus('error');
      setFeedbackMessage('Please enter a valid email address so I can reply cleanly.');
      return;
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setSubmitStatus('error');
      setFeedbackMessage(
        `Email service configuration is unavailable right now. Please write directly to ${PERSONAL_INFO.email}.`,
      );
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setFeedbackMessage('');

    const now = new Date();
    const submissionDate = now.toLocaleDateString('en-IN', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
    const submissionTime = now.toLocaleTimeString('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
    const combinedTimestamp = `${submissionDate}, ${submissionTime} IST`;
    const resolvedSubject = trimmedSubject || `Portfolio Inquiry from ${trimmedName}`;

    const templateParams = {
      to_email: RECIPIENT_EMAIL,
      subject: resolvedSubject,
      title: resolvedSubject,
      visitor_subject: resolvedSubject,
      reply_to: trimmedEmail,
      from_name: trimmedName,
      name: trimmedName,
      student_name: trimmedName,
      studentName: trimmedName,
      from_email: trimmedEmail,
      email: trimmedEmail,
      student_email: trimmedEmail,
      studentEmail: trimmedEmail,
      student_mobile: 'Not provided',
      selected_course: 'Portfolio Contact',
      enquiry_type: 'Portfolio Inquiry',
      form_type: 'Portfolio Contact Form',
      submission_date: submissionDate,
      submission_time: submissionTime,
      submitted_at: combinedTimestamp,
      time: combinedTimestamp,
      date_time: combinedTimestamp,
      submittedAt: combinedTimestamp,
      portfolio_source: PORTFOLIO_SOURCE,
      student_message: trimmedMessage,
      additional_details: trimmedMessage,
      message: trimmedMessage,
    };

    try {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, {
        publicKey: EMAILJS_PUBLIC_KEY,
      });

      setSubmitStatus('success');
      setFeedbackMessage('Message delivered! Thank you for reaching out — I will reply shortly.');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch {
      setSubmitStatus('error');
      setFeedbackMessage(
        `Could not send through the form right now. Please email me directly at ${PERSONAL_INFO.email}.`,
      );
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 lg:py-32 relative bg-transparent overflow-hidden transition-colors duration-200"
    >
      {/* Centered Radial Glow Orb (matches reel step_8.png) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 w-[min(92vw,540px)] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(126,178,255,0.2)_0%,rgba(232,155,108,0.12)_38%,transparent_72%)] blur-3xl"
      />

      <div className="max-w-5xl mx-auto px-5 sm:px-8 relative z-10 space-y-14">
        {/* Top Centered Editorial CTA Block (matches reel step_8.png) */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center space-y-6"
        >
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.28em] text-theme-accent">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e89b6c]" />
            <span>CONTACT</span>
          </div>

          <h2 className="font-serif-editorial contact-editorial-clamp font-medium text-theme-primary max-w-3xl mx-auto">
            Have an idea?{' '}
            <span className="italic text-theme-accent font-normal block sm:inline">
              Let&apos;s build it calmly.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-theme-secondary max-w-xl mx-auto leading-relaxed">
            Open to Frontend, Full-Stack (React / Next.js / Node.js), and Salesforce Engineering
            opportunities or thoughtful product collaborations.
          </p>

          {/* Cream Pill Email Action + Copy */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[var(--accent-cream)] text-[var(--bg-primary)] hover:opacity-90 font-medium text-sm shadow-lg transition-all hover:-translate-y-0.5"
            >
              <Mail className="w-4 h-4" />
              <span>{PERSONAL_INFO.email}</span>
              <ArrowUpRight className="w-4 h-4 opacity-70" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full card-box text-xs font-mono text-theme-primary hover:border-[#7eb2ff]/60 cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-theme-accent" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>

          {/* Direct Links Row */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-1 text-xs font-mono text-theme-muted">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-theme-primary transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <span aria-hidden="true">&bull;</span>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-theme-primary transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <span aria-hidden="true">&bull;</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-theme-accent" />
              <span>{PERSONAL_INFO.location}</span>
            </span>
          </div>

          <div className="pt-2">
            <span className="font-signature text-3xl sm:text-4xl text-theme-primary/85 select-none">
              {PERSONAL_INFO.name}
            </span>
          </div>
        </motion.div>

        {/* Functional EmailJS Message Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="card-box rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#7eb2ff]/45 to-transparent" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 mb-6 border-b border-theme-subtle">
            <div>
              <h3 className="font-serif-editorial text-2xl sm:text-3xl font-medium text-theme-primary">
                Send a Direct Note
              </h3>
              <p className="text-xs sm:text-sm text-theme-muted mt-0.5">
                Delivered directly to my inbox with instant IST timestamp.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 self-start sm:self-auto px-3 py-1 rounded-full bg-accent-subtle border border-theme text-[11px] font-mono text-theme-accent">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{PERSONAL_INFO.status}</span>
            </span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono uppercase tracking-wider text-theme-secondary"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Sweety Alley"
                  className="w-full px-4 py-3 rounded-xl bg-theme-surface/90 border border-theme text-sm text-theme-primary placeholder-theme-muted focus:outline-none focus:border-[#7eb2ff] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-mono uppercase tracking-wider text-theme-secondary"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-theme-surface/90 border border-theme text-sm text-theme-primary placeholder-theme-muted focus:outline-none focus:border-[#7eb2ff] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-mono uppercase tracking-wider text-theme-secondary"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                placeholder="Role opportunity, collaboration, or project discussion"
                className="w-full px-4 py-3 rounded-xl bg-theme-surface/90 border border-theme text-sm text-theme-primary placeholder-theme-muted focus:outline-none focus:border-[#7eb2ff] transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono uppercase tracking-wider text-theme-secondary"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Tell me about your team, timeline, or project..."
                className="w-full px-4 py-3 rounded-xl bg-theme-surface/90 border border-theme text-sm text-theme-primary placeholder-theme-muted focus:outline-none focus:border-[#7eb2ff] transition-colors resize-y"
              />
            </div>

            {submitStatus !== 'idle' && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-start gap-2.5 p-3.5 rounded-xl border text-xs sm:text-sm ${
                  submitStatus === 'success'
                    ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-700 dark:text-emerald-300'
                    : 'bg-rose-500/10 border-rose-500/35 text-rose-700 dark:text-rose-300'
                }`}
              >
                {submitStatus === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{feedbackMessage}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <span className="text-[11px] font-mono text-theme-muted">
                Direct reply guaranteed from {PERSONAL_INFO.email}
              </span>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--accent-cream)] text-[var(--bg-primary)] hover:opacity-90 disabled:opacity-60 font-semibold text-sm transition-all cursor-pointer shadow-md"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
