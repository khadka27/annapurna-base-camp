"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { signIn } from "next-auth/react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  X,
} from "lucide-react";

const REMEMBER_EMAIL_KEY = "abc_admin_remembered_email";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@annapurna.com");
  const [password, setPassword] = useState("admin123");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [forgotOpen, setForgotOpen] = useState(false);

  useEffect(() => {
    try {
      const savedEmail = window.localStorage.getItem(REMEMBER_EMAIL_KEY);
      if (savedEmail) {
        setEmail(savedEmail);
        setRememberMe(true);
      }
    } catch {
      // Ignore storage failures
    }
  }, []);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.ok && !res?.error) {
        try {
          localStorage.setItem("admin_auth", "true");
          if (rememberMe) {
            localStorage.setItem(REMEMBER_EMAIL_KEY, email.trim());
          } else {
            localStorage.removeItem(REMEMBER_EMAIL_KEY);
          }
        } catch {
          // Ignore storage errors
        }
        router.push("/admin/dashboard");
      } else {
        setErrorMsg(res?.error || "Invalid admin login credentials.");
      }
    } catch {
      setErrorMsg("Network or server authentication error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-12 bg-[var(--adm-bg)] text-[var(--adm-text)]">
      {/* Left 50%: Annapurna Mountain Photography & Branding (Desktop) */}
      <div className="hidden lg:flex lg:col-span-6 relative overflow-hidden bg-[#0E1422] flex-col justify-between p-10 xl:p-14 text-white">
        <Image
          src="/images/Annapurna-Base-Camp.jpg"
          alt="Annapurna Base Camp mountain sanctuary at 4,130m"
          fill
          priority
          sizes="50vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(14,20,34,0.65) 0%, rgba(14,20,34,0.28) 50%, rgba(14,20,34,0.82) 100%)",
          }}
        />

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-9 h-9 rounded-[10px] bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center">
            <svg viewBox="0 0 28 28" fill="none" className="w-5 h-5">
              <path
                d="M3 22L10.5 9.5L15.5 17.5L19 12.5L25 22H3Z"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <p className="text-[15px] font-semibold tracking-tight">
              Annapurna Guest House
            </p>
            <p className="text-[12px] text-white/75">
              Elevation 4,130 m · Sanctuary Management
            </p>
          </div>
        </div>

        <div className="relative z-10 max-w-[440px] space-y-3">
          <h2 className="text-[32px] font-semibold tracking-[-0.03em] leading-tight">
            Hospitality operations at the roof of the Annapurna Sanctuary.
          </h2>
          <p className="text-[14.5px] leading-[1.65] text-white/80">
            Manage room inventory, guest arrivals, restaurant &amp; trail
            services, gallery photography, and seasonal dispatches from one
            unified workspace.
          </p>
        </div>
      </div>

      {/* Right 50%: Clean Login Form */}
      <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-10 lg:p-14">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--adm-muted)] hover:text-[var(--adm-text)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to website</span>
          </Link>

          <span className="lg:hidden text-[13px] font-semibold text-[var(--adm-text)]">
            Annapurna Admin
          </span>
        </div>

        <div className="w-full max-w-[400px] mx-auto my-8 space-y-6">
          <div className="space-y-1.5">
            <h1 className="text-[28px] font-semibold tracking-[-0.03em] text-[var(--adm-text)]">
              Welcome back
            </h1>
            <p className="text-[14px] text-[var(--adm-muted)]">
              Sign in with your administrator credentials to open the console.
            </p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="p-3.5 rounded-[10px] bg-[var(--adm-danger-bg)] text-[var(--adm-danger)] text-[13px] font-medium flex items-center gap-2"
            >
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="text-[13px] font-medium text-[var(--adm-text)] block mb-1.5"
              >
                Email address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[var(--adm-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@annapurna.com"
                  className="w-full h-11 pl-10 pr-3 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] placeholder-[var(--adm-muted)] focus:outline-none focus:border-[var(--adm-accent)] focus:ring-2 focus:ring-[var(--adm-accent)]/15"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="login-password"
                  className="text-[13px] font-medium text-[var(--adm-text)]"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setForgotOpen(true)}
                  className="text-[12.5px] font-medium text-[var(--adm-accent)] hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[var(--adm-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full h-11 pl-10 pr-10 rounded-[9px] border border-[var(--adm-border)] bg-[var(--adm-card)] text-[14px] text-[var(--adm-text)] placeholder-[var(--adm-muted)] focus:outline-none focus:border-[var(--adm-accent)] focus:ring-2 focus:ring-[var(--adm-accent)]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[var(--adm-muted)] hover:text-[var(--adm-text)] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-[13px] text-[var(--adm-text-sec)] cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded accent-[var(--adm-accent)]"
              />
              <span>Remember my email on this device</span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-[9px] bg-[var(--adm-primary)] hover:bg-[var(--adm-primary-hover)] text-[var(--adm-primary-fg)] text-[14px] font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign in</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="pt-5 border-t border-[var(--adm-border)] flex items-center justify-between gap-3">
            <span className="text-[12px] text-[var(--adm-muted)]">
              Demo credentials:
            </span>
            <button
              type="button"
              onClick={() => {
                setEmail("admin@annapurna.com");
                setPassword("admin123");
              }}
              className="admin-mono text-[12px] px-3 py-1.5 rounded-[7px] border border-[var(--adm-border)] bg-[var(--adm-card)] hover:bg-[var(--adm-active-nav)] text-[var(--adm-text-sec)] cursor-pointer"
            >
              admin@annapurna.com / admin123
            </button>
          </div>
        </div>

        <p className="text-[12px] text-[var(--adm-muted)] text-center lg:text-left">
          Annapurna Guest House &amp; Restaurant · Administrative Console
        </p>
      </div>

      {/* Forgot Password Info Modal */}
      <AnimatePresence>
        {forgotOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setForgotOpen(false)}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[420px] rounded-[14px] border border-[var(--adm-border)] bg-[var(--adm-card)] p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-[16px] font-semibold text-[var(--adm-text)]">
                  Password Recovery
                </h3>
                <button
                  type="button"
                  onClick={() => setForgotOpen(false)}
                  className="w-8 h-8 rounded-[8px] flex items-center justify-center text-[var(--adm-muted)] hover:bg-[var(--adm-active-nav)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[13.5px] leading-[1.6] text-[var(--adm-text-sec)]">
                Administrator credentials are stored in your PostgreSQL{" "}
                <span className="admin-mono text-[12.5px]">AdminUser</span>{" "}
                table. Once logged in, you can rotate your email and password
                under <strong>Settings → Account &amp; Security</strong>, or
                re-run the database seed script if access is locked.
              </p>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setForgotOpen(false)}
                  className="h-9 px-4 rounded-[8px] bg-[var(--adm-primary)] text-[var(--adm-primary-fg)] text-[13px] font-medium cursor-pointer"
                >
                  Understood
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
