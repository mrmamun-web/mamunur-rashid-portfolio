
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MessageSquare,
  Globe,
  Send,
  Check,
  Copy,
  CalendarClock,
  ExternalLink,
  Sparkles,
  MapPin,
} from "lucide-react";
import { api } from "@/lib/api";
import { useSettings } from "@/hooks/useSettings";

const PRIMARY = "#171717";
const SECONDARY = "#B4532A";
const IVORY = "#171717";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const { data: settings } = useSettings();

  const DEFAULT_MEETING_URL =
    "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ1BoiiiiIA5Oo22YNFCmFPMHCes4DDo3IATKgLs43xvKX72cWk1MJkpA0Sj-dDwYpJckYI70L-q";

  const meetingUrl =
    settings?.calendly_url?.trim() || DEFAULT_MEETING_URL;

  const contactEmail =
    settings?.email?.trim() || "mrmamun.web@gmail.com";

  const contactPhone =
    settings?.phone?.trim() || "+880 1978529953";

  const whatsappNumber = contactPhone.replace(/[^0-9]/g, "");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      console.error("Unable to copy email.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      await api.contact.send({
        name: formData.name,
        email: formData.email,
        subject: formData.subject || "Portfolio Contact Inquiry",
        message: formData.message,
      });

      setStatus({
        type: "success",
        message:
          "Message sent successfully! I will respond within 24 hours.",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact Form Error:", error);

      setStatus({
        type: "error",
        message:
          "Unable to send your message. Please contact me directly via Email or WhatsApp.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#171717]/10 bg-[#F1E8D5] px-3 py-2.5 text-xs text-[#171717] outline-none transition-all duration-300 placeholder:text-[#171717]/40 focus:border-[#B4532A] focus:bg-[#F1E8D5] focus:ring-2 focus:ring-[#B4532A]/10";

  return (
    <section
      id="contact"
      data-theme="dark"
      className="relative w-full overflow-hidden bg-[#F6F2E7] px-6 pt-12 pb-10 text-[#171717] sm:px-10 sm:pt-14 sm:pb-10 lg:px-16 lg:pt-16 lg:pb-11"
    >
      {/* Background Decoration */}
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full blur-[150px]"
        style={{ backgroundColor: `${SECONDARY}18` }}
      />

      <div
        className="pointer-events-none absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full blur-[150px]"
        style={{ backgroundColor: `${SECONDARY}12` }}
      />

      {/* Decorative Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `radial-gradient(${IVORY} 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1100px] translate-y-3 grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-9">

        {/* LEFT SIDE */}
        <div className="space-y-4 lg:col-span-6">

          {/* Section Label */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5 }}
            className="flex w-fit items-center gap-2 rounded-full border border-[#B4532A]/30 bg-[#B4532A]/10 px-4 py-2 font-mono text-[11px] tracking-wider text-[#D98A62]"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#B4532A]" />
            LET'S CONNECT
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-space-grotesk text-2xl font-bold leading-[1.08] tracking-tight text-[#171717] sm:text-3xl lg:text-[36px]">
              Let's Build
              <span className="mt-1 block text-[#B4532A]">
                Scalable Systems
              </span>
              Together.
            </h2>

            <p className="mt-3 max-w-lg text-xs leading-6 text-[#171717]/65 sm:text-base">
              Have an idea, a project, or need expert guidance?
              I'm here to help. Let's turn your vision into
              reliable, meaningful software.
            </p>

            <div className="mt-5 h-[3px] w-20 rounded-full bg-[#B4532A]" />
          </motion.div>

          {/* Availability */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex w-fit items-center gap-3 rounded-full border border-[#B4532A]/25 bg-[#F1E8D5] px-3 py-2"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B4532A] opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#B4532A]" />
            </span>

            <span className="text-xs font-medium text-[#171717]/85 sm:text-sm">
              Available for Worldwide Remote Projects
            </span>
          </motion.div>

          {/* Meeting CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-wrap items-center gap-5"
          >
            <a
              href={meetingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#B4532A] px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#963F20] hover:shadow-[0_8px_25px_rgba(180,83,42,0.25)]"
            >
              <CalendarClock className="h-4 w-4" />
              Schedule a Meeting
              <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>

            <span className="text-xs text-[#171717]/50">
              Book a 30-min call · Google Meet
            </span>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 gap-2 sm:grid-cols-2"
          >

            {/* Email */}
            <div className="group flex min-w-0 items-center justify-between gap-3 rounded-lg border border-[#171717]/10 bg-[#F1E8D5] p-2.5 transition-all duration-300 hover:border-[#B4532A]/50 hover:bg-[#B4532A]/[0.06]">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#B4532A]/15 text-[#D98A62]">
                  <Mail className="h-4 w-4" />
                </div>

                <div className="min-w-0">
                  <p className="mb-1 font-mono text-[10px] text-[#171717]/45">
                    EMAIL
                  </p>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="block whitespace-nowrap text-[11px] font-semibold text-[#171717] transition-colors hover:text-[#D98A62]"
                  >
                    {contactEmail}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                title="Copy email"
                className="shrink-0 rounded-lg p-2 text-[#171717]/50 transition-colors hover:bg-[#B4532A]/15 hover:text-[#D98A62]"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[#D98A62]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-w-0 items-center gap-3 rounded-lg border border-[#171717]/10 bg-[#F1E8D5] p-2.5 transition-all duration-300 hover:border-[#B4532A]/50 hover:bg-[#B4532A]/[0.06]"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#B4532A]/15 text-[#D98A62]">
                <MessageSquare className="h-4 w-4" />
              </div>

              <div className="min-w-0">
                <p className="mb-1 font-mono text-[10px] text-[#171717]/45">
                  WHATSAPP
                </p>
                <p className="text-xs font-semibold text-[#171717] transition-colors group-hover:text-[#D98A62]">
                  {contactPhone}
                </p>
              </div>
            </a>

            {/* Location */}
            <div className="flex items-center gap-3 rounded-lg border border-[#171717]/10 bg-[#F1E8D5] p-2.5 transition-all duration-300 hover:border-[#B4532A]/50 hover:bg-[#B4532A]/[0.06]">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#B4532A]/15 text-[#D98A62]">
                <MapPin className="h-4 w-4" />
              </div>

              <div>
                <p className="mb-1 font-mono text-[10px] text-[#171717]/45">
                  LOCATION
                </p>
                <p className="text-xs font-semibold text-[#171717]">
                  Dhaka, Bangladesh
                </p>
              </div>
            </div>

            {/* Remote Availability */}
            <div className="flex items-center gap-3 rounded-lg border border-[#171717]/10 bg-[#F1E8D5] p-2.5 transition-all duration-300 hover:border-[#B4532A]/50 hover:bg-[#B4532A]/[0.06]">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#B4532A]/15 text-[#D98A62]">
                <Globe className="h-4 w-4" />
              </div>

              <div>
                <p className="mb-1 font-mono text-[10px] text-[#171717]/45">
                  WORK MODE
                </p>
                <p className="text-xs font-semibold text-[#171717]">
                  Worldwide Remote
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT SIDE - CONTACT FORM */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-2xl border border-[#B4532A]/25 bg-[#F2EBD5] p-3.5 shadow-lg shadow-black/15 sm:p-4 lg:col-span-6"
        >
          {/* Top Accent */}
          <div className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-transparent via-[#B4532A] to-transparent" />

          {/* Form Header */}
          <div className="mb-3 flex items-center justify-between border-b border-[#171717]/10 pb-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B4532A]/15 text-[#D98A62]">
                <Sparkles className="h-4 w-4" />
              </div>

              <div>
                <h3 className="font-space-grotesk text-sm font-bold text-[#171717]">
                  Send a Message
                </h3>
                <p className="font-mono text-[10px] text-[#171717]/40">
                  DIRECT PROJECT INQUIRY
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#171717]/55">
              <span className="h-2 w-2 rounded-full bg-[#B4532A]" />
              Online
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3">

            {/* Name */}
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-[#171717]/70"
              >
                Your Name
              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                required
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className={inputClass}
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-[#171717]/70"
              >
                Your Email
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                required
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className={inputClass}
              />
            </div>

            {/* Subject */}
            <div>
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-[#171717]/70"
              >
                Subject
              </label>

              <input
                id="contact-subject"
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project Inquiry / Collaboration"
                className={inputClass}
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-[#171717]/70"
              >
                Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project, requirements, or ideas..."
                className={`${inputClass} min-h-[75px] resize-y`}
              />
            </div>

            {/* Submission Status */}
            {status && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-xl border p-3.5 text-xs leading-5 ${
                  status.type === "success"
                    ? "border-[#B4532A]/40 bg-[#B4532A]/10 text-[#171717]"
                    : "border-red-500/30 bg-red-500/10 text-red-300"
                }`}
                role="status"
                aria-live="polite"
              >
                {status.message}
              </motion.div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="group relative flex h-10 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#B4532A] px-5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#963F20] hover:shadow-[0_8px_25px_rgba(180,83,42,0.25)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Sending Message...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  Send Message
                </>
              )}
            </button>

            <p className="pt-1 text-center text-[10px] text-[#171717]/35">
              Your information will only be used to respond to your inquiry.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

