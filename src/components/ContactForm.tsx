import { FormEvent, useState } from 'react';
import emailjs from '@emailjs/browser';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';

const EMAILJS_SERVICE_ID = 'service_vtuchjd';
const EMAILJS_TEMPLATE_ID = 'template_x9ky5mn';
const EMAILJS_PUBLIC_KEY = 'GpNFErEb7cc89EGCK';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) next.subject = 'Please add a short subject line.';
    if (message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    try {
      const trimmedName = name.trim();
      const trimmedEmail = email.trim();
      const trimmedSubject = subject.trim();
      const trimmedMessage = message.trim();


      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          user_name: trimmedName,
          user_email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          reply_to: trimmedEmail,
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      );

      setSubmitted(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setSubmitError(
        'Unable to send your message right now. Please try again or email pranavpathania144@gmail.com directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-[#F8FAFC] dark:bg-[#1B293B] border border-[#E2E8F0] dark:border-[#25354A] p-8 space-y-4">
        <div className="w-11 h-11 rounded-full bg-[#A7F3D0]/60 dark:bg-[#14B8A6]/20 text-[#0B2545] dark:text-[#5EEAD4] flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-display text-2xl font-bold text-[#0B2545] dark:text-[#F8FAFC]">
          Message Sent Successfully
        </h3>
        <p className="text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed max-w-md">
          Thank you for reaching out. Your message has been delivered to Pranav&apos;s inbox and he will follow up with you shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg bg-[#0B2545] dark:bg-[#14B8A6] text-white dark:text-[#0B1220] hover:bg-[#13315C] dark:hover:bg-[#5EEAD4] transition-colors cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl bg-[#F8FAFC] dark:bg-[#1B293B] border border-[#E2E8F0] dark:border-[#25354A] p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <label className="block">
          <span className="block text-xs font-semibold text-[#102A43] dark:text-[#F8FAFC] mb-1.5">
            Name
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#131D2E] border border-[#E2E8F0] dark:border-[#25354A] text-[#102A43] dark:text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0EA5A4] dark:focus:border-[#14B8A6] transition-colors"
          />
          {errors.name && (
            <span className="mt-1 block text-xs font-medium text-rose-600 dark:text-rose-400">
              {errors.name}
            </span>
          )}
        </label>

        <label className="block">
          <span className="block text-xs font-semibold text-[#102A43] dark:text-[#F8FAFC] mb-1.5">
            Email
          </span>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#131D2E] border border-[#E2E8F0] dark:border-[#25354A] text-[#102A43] dark:text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0EA5A4] dark:focus:border-[#14B8A6] transition-colors"
          />
          {errors.email && (
            <span className="mt-1 block text-xs font-medium text-rose-600 dark:text-rose-400">
              {errors.email}
            </span>
          )}
        </label>
      </div>

      <label className="block">
        <span className="block text-xs font-semibold text-[#102A43] dark:text-[#F8FAFC] mb-1.5">
          Subject
        </span>
        <input
          type="text"
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
          }}
          placeholder="Internship, analytics role, or collaboration"
          aria-invalid={Boolean(errors.subject)}
          className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#131D2E] border border-[#E2E8F0] dark:border-[#25354A] text-[#102A43] dark:text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0EA5A4] dark:focus:border-[#14B8A6] transition-colors"
        />
        {errors.subject && (
          <span className="mt-1 block text-xs font-medium text-rose-600 dark:text-rose-400">
            {errors.subject}
          </span>
        )}
      </label>

      <label className="block">
        <span className="block text-xs font-semibold text-[#102A43] dark:text-[#F8FAFC] mb-1.5">
          Message
        </span>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder="Share details about the opportunity or analytics initiative..."
          aria-invalid={Boolean(errors.message)}
          className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#131D2E] border border-[#E2E8F0] dark:border-[#25354A] text-[#102A43] dark:text-[#F8FAFC] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0EA5A4] dark:focus:border-[#14B8A6] transition-colors resize-y"
        />
        {errors.message && (
          <span className="mt-1 block text-xs font-medium text-rose-600 dark:text-rose-400">
            {errors.message}
          </span>
        )}
      </label>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-lg bg-rose-50 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-900/60 text-xs font-medium text-rose-700 dark:text-rose-300"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <span className="text-xs text-[#64748B] dark:text-[#94A3B8]">
          Open to full-time roles, internships, and consulting collaborations.
        </span>
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-lg bg-[#0B2545] hover:bg-[#13315C] dark:bg-[#14B8A6] dark:hover:bg-[#5EEAD4] text-white dark:text-[#0B1220] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
        >
          {submitting ? (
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
  );
}
