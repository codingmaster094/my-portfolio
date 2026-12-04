"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,  
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { PROFILE_DATA } from "@/lib/portfolio-data";
import type { ContactApiResponse, ContactPayload } from "@/types/portfolio";

interface ToastState {
  type: "success" | "error";
  message: string;
}

const INITIAL_FORM: ContactPayload = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState<ContactPayload>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const showToast = (nextToast: ToastState) => {
    setToast(nextToast);
    setTimeout(() => {
      setToast((current) =>
        current?.message === nextToast.message ? null : current
      );
    }, 5500);
  };

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      showToast({
        type: "success",
        message: `${label} copied to clipboard.`,
      });
      setTimeout(() => {
        setCopiedField((curr) => (curr === label ? null : curr));
      }, 2000);
    } catch {
      showToast({
        type: "error",
        message: `Could not copy ${label.toLowerCase()}. Please select and copy manually.`,
      });
    }
  };

  const validateClient = (): boolean => {
    const errors: Record<string, string> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim() || form.subject.trim().length < 2) {
      errors.subject = "Please enter a subject.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      errors.message = "Please include at least 10 characters in your message.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateClient()) return;

    setSubmitting(true);
    setFieldErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = (await response.json()) as ContactApiResponse & {
        errors?: Record<string, string>;
      };

      if (!response.ok || !result.success) {
        if (result.errors) {
          setFieldErrors(result.errors);
        }
        showToast({
          type: "error",
          message:
            result.message || "Failed to send message. Please try again.",
        });
        return;
      }

      setForm(INITIAL_FORM);
      showToast({
        type: "success",
        message:
          result.message ||
          "Inquiry submitted successfully! Dipak will respond shortly.",
      });
    } catch {
      showToast({
        type: "error",
        message:
          "Network error while sending your message. Please try again shortly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const contactItems = [
    {
      label: "Email",
      value: PROFILE_DATA.email,
      href: `mailto:${PROFILE_DATA.email}`,
      icon: Mail,
      accent: "indigo" as const,
    },
    {
      label: "Phone",
      value: PROFILE_DATA.phone,
      href: `tel:+91${PROFILE_DATA.phoneRaw}`,
      icon: Phone,
      accent: "emerald" as const,
    },
    {
      label: "Location",
      value: PROFILE_DATA.location,
      href: undefined,
      icon: MapPin,
      accent: "indigo" as const,
    },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 -z-10 h-[380px] w-[540px] rounded-full opacity-25 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle at center, rgba(99, 102, 241, 0.35), rgba(16, 185, 129, 0.12), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#6366F1]">
            05 / Get In Touch
          </span>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#FAFAFA] sm:text-4xl">
            Let&apos;s Build Something Exceptional
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA]">
            Open to Full Stack Developer, Next.js, and Shopify engineering roles
            or high-impact freelance engagements. Submissions are persisted
            directly to MongoDB Atlas via{" "}
            <code className="font-mono text-xs text-[#10B981]">
              POST /api/contact
            </code>
            .
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            {contactItems.map((item) => {
              const Icon = item.icon;
              const isCopied = copiedField === item.label;
              const isEmerald = item.accent === "emerald";

              return (
                <div
                  key={item.label}
                  className="glass-card glass-card-hover flex items-center justify-between gap-4 rounded-2xl p-5"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                        isEmerald
                          ? "border-[#10B981]/25 bg-[#10B981]/10 text-[#10B981]"
                          : "border-[#6366F1]/25 bg-[#6366F1]/10 text-[#6366F1]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="mt-0.5 block truncate font-medium text-[#FAFAFA] transition-colors hover:text-[#6366F1]"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-0.5 truncate font-medium text-[#FAFAFA]">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleCopy(item.label, item.value)}
                    aria-label={`Copy ${item.label}`}
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-[#09090B]/80 px-3 font-mono text-xs text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-[#FAFAFA]"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#10B981]" />
                        <span className="text-[#10B981]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}

            {/* Availability Note Card */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#10B981] shadow-[0_0_10px_#10B981]" />
                <p className="font-mono text-xs font-medium text-[#10B981]">
                  Typical Response Time: Within 24 Hours
                </p>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                Available for full-time opportunities, contract storefront
                builds, and Next.js + MongoDB architecture consulting.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={(e) => void handleSubmit(e)}
              noValidate
              className="glass-card rounded-2xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs font-medium text-[#A1A1AA]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-white/10 bg-[#09090B]/90 px-4 py-3 text-sm text-[#FAFAFA] placeholder:text-[#A1A1AA]/45 focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1] focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs font-medium text-[#A1A1AA]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/10 bg-[#09090B]/90 px-4 py-3 text-sm text-[#FAFAFA] placeholder:text-[#A1A1AA]/45 focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1] focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-xs font-medium text-[#A1A1AA]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder="Full Stack Role / Shopify Storefront Project"
                  className="w-full rounded-xl border border-white/10 bg-[#09090B]/90 px-4 py-3 text-sm text-[#FAFAFA] placeholder:text-[#A1A1AA]/45 focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1] focus:outline-none"
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs font-medium text-[#A1A1AA]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Tell me about your role, project timeline, or technical goals..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#09090B]/90 px-4 py-3 text-sm text-[#FAFAFA] placeholder:text-[#A1A1AA]/45 focus:border-[#6366F1] focus:ring-1 focus:ring-[#6366F1] focus:outline-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <p className="font-mono text-[11px] text-[#A1A1AA]">
                  Encrypted &amp; stored via MongoDB Atlas
                </p>
                <motion.button
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={submitting}
                  className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#6366F1] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(99,102,241,0.85)] transition-all hover:bg-[#5558E6] hover:shadow-[0_0_32px_-2px_rgba(99,102,241,0.95)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                  />
                  {submitting ? (
                    <>
                      <Loader2 className="relative z-10 h-4 w-4 animate-spin" />
                      <span className="relative z-10">Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      <span className="relative z-10">Send Message</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className={`fixed right-5 bottom-5 z-50 flex max-w-sm items-start gap-3 rounded-xl border px-4 py-3.5 shadow-2xl backdrop-blur-xl ${
              toast.type === "success"
                ? "border-[#10B981]/35 bg-[#111114]/95 text-[#FAFAFA]"
                : "border-rose-500/35 bg-[#111114]/95 text-[#FAFAFA]"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
            )}
            <p className="text-xs leading-relaxed text-[#FAFAFA]">
              {toast.message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
