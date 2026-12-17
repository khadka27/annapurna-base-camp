"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AlertCircle, Loader2, RefreshCw, Send } from "lucide-react";
import { CustomSelect } from "@/components/CustomSelect";
import { EASE } from "@/components/animations/motion-config";

const MAX_MESSAGE_CHARS = 1000;

export function ContactFormClient() {
  const shouldReduceMotion = useReducedMotion();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryType, setInquiryType] = useState("Room Reservation");
  const [message, setMessage] = useState("");

  const [fieldErrors, setFieldErrors] = useState<{
    fullName?: string;
    email?: string;
    message?: string;
  }>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const validateFields = () => {
    const errs: { fullName?: string; email?: string; message?: string } = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      errs.fullName = "Please enter your full name (at least 2 characters).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (!message.trim() || message.trim().length < 10) {
      errs.message = "Please write your message (minimum 10 characters).";
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!validateFields()) {
      setErrorMsg("Please review the highlighted fields below.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  if (submitted) {
    return (
      <motion.div
        initial={
          shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }
        }
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="p-8 sm:p-10 rounded-[20px] bg-white border border-[#E7E8EB] text-center space-y-5"
      >
        <div className="w-14 h-14 rounded-full bg-[#15805A]/10 text-[#15805A] flex items-center justify-center mx-auto">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-7 h-7"
            aria-hidden="true"
          >
            <motion.path
              d="M5 13l4 4L19 7"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE }}
            />
          </svg>
        </div>

        <div className="space-y-2">
          <h3 className="text-[24px] sm:text-[28px] font-medium tracking-[-0.03em] text-[#0F141C]">
            Message Received
          </h3>
          <p className="text-[15px] text-[#53616B] max-w-md mx-auto leading-[1.7]">
            Thank you, <strong className="text-[#0F141C]">{fullName}</strong>.
            Our reception desk has received your{" "}
            <strong className="text-[#0F141C]">{inquiryType}</strong> inquiry
            and will reply to{" "}
            <span className="text-[#1B2236] font-medium">{email}</span> shortly.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFullName("");
            setEmail("");
            setPhone("");
            setMessage("");
            setFieldErrors({});
            setErrorMsg("");
          }}
          className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-full border border-[#E7E8EB] bg-white hover:border-[#0F141C] text-[#0F141C] text-[14px] font-medium transition-colors cursor-pointer"
        >
          Send Another Message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {errorMsg && (
        <div
          role="alert"
          className="p-3.5 rounded-[12px] bg-[#B93C3C]/10 border border-[#B93C3C]/30 text-[#B93C3C] text-[13.5px] font-medium flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMsg("")}
            className="inline-flex items-center gap-1 text-[12px] underline underline-offset-2 shrink-0 cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            Dismiss
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-full-name"
            className="text-[13px] font-medium text-[#0F141C] block mb-1.5"
          >
            Full Name <span className="text-[#B93C3C]">*</span>
          </label>
          <input
            id="contact-full-name"
            type="text"
            required
            value={fullName}
            aria-invalid={Boolean(fieldErrors.fullName)}
            onChange={(e) => {
              setFullName(e.target.value);
              if (fieldErrors.fullName) {
                setFieldErrors((p) => ({ ...p, fullName: undefined }));
              }
            }}
            placeholder="Your full name"
            className={`w-full min-h-[46px] px-4 py-2.5 rounded-[12px] bg-white border text-[#0F141C] placeholder-[#8B919B] text-[14.5px] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B2236]/15 ${
              fieldErrors.fullName
                ? "border-[#B93C3C]"
                : "border-[#E7E8EB] focus:border-[#1B2236]"
            }`}
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-[12px] text-[#B93C3C]">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="text-[13px] font-medium text-[#0F141C] block mb-1.5"
          >
            Email Address <span className="text-[#B93C3C]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            aria-invalid={Boolean(fieldErrors.email)}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) {
                setFieldErrors((p) => ({ ...p, email: undefined }));
              }
            }}
            placeholder="name@example.com"
            className={`w-full min-h-[46px] px-4 py-2.5 rounded-[12px] bg-white border text-[#0F141C] placeholder-[#8B919B] text-[14.5px] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B2236]/15 ${
              fieldErrors.email
                ? "border-[#B93C3C]"
                : "border-[#E7E8EB] focus:border-[#1B2236]"
            }`}
          />
          {fieldErrors.email && (
            <p className="mt-1 text-[12px] text-[#B93C3C]">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-phone"
            className="text-[13px] font-medium text-[#0F141C] block mb-1.5"
          >
            Phone / WhatsApp (Optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+977 ..."
            className="w-full min-h-[46px] px-4 py-2.5 rounded-[12px] bg-white border border-[#E7E8EB] focus:border-[#1B2236] focus:ring-2 focus:ring-[#1B2236]/15 text-[#0F141C] placeholder-[#8B919B] text-[14.5px] transition-colors focus:outline-none"
          />
        </div>

        <CustomSelect
          dark={false}
          label="Inquiry Type"
          value={inquiryType}
          onChange={setInquiryType}
          options={[
            { value: "Room Reservation", label: "Room Reservation" },
            {
              value: "Trekking Guide Package",
              label: "Trekking Guide Package",
            },
            {
              value: "Altitude & Weather Guidance",
              label: "Altitude & Weather Guidance",
            },
            {
              value: "Emergency Rescue Support",
              label: "Emergency Rescue Support",
            },
            { value: "General Inquiry", label: "General Inquiry" },
          ]}
          required
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label
            htmlFor="contact-message"
            className="text-[13px] font-medium text-[#0F141C]"
          >
            Message <span className="text-[#B93C3C]">*</span>
          </label>
          <span className="text-[12px] text-[#8B919B] tabular-nums">
            {message.length} / {MAX_MESSAGE_CHARS}
          </span>
        </div>
        <textarea
          id="contact-message"
          required
          rows={5}
          maxLength={MAX_MESSAGE_CHARS}
          value={message}
          aria-invalid={Boolean(fieldErrors.message)}
          onChange={(e) => {
            setMessage(e.target.value);
            if (fieldErrors.message) {
              setFieldErrors((p) => ({ ...p, message: undefined }));
            }
          }}
          placeholder="Tell us about your trek dates, group size, dietary preferences, or questions..."
          className={`w-full px-4 py-3 rounded-[12px] bg-white border text-[#0F141C] placeholder-[#8B919B] text-[14.5px] leading-[1.6] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B2236]/15 ${
            fieldErrors.message
              ? "border-[#B93C3C]"
              : "border-[#E7E8EB] focus:border-[#1B2236]"
          }`}
        />
        {fieldErrors.message && (
          <p className="mt-1 text-[12px] text-[#B93C3C]">
            {fieldErrors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full min-h-[50px] py-3.5 px-6 rounded-full bg-[#1B2236] hover:bg-[#0F141C] text-white font-medium text-[15px] transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2236] focus-visible:ring-offset-2"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending Message...</span>
          </>
        ) : (
          <>
            <span>Send Message</span>
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}
