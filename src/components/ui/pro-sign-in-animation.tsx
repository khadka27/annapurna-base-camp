"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
} from "lucide-react";

const RING_SIZES = [300, 372, 452, 542, 644, 758, 884, 1000] as const;

export interface ProSignInAnimationProps {
  email?: string;
  password?: string;
  onEmailChange?: (value: string) => void;
  onPasswordChange?: (value: string) => void;
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
  loading?: boolean;
  errorMsg?: string;
  heading?: string;
  subheading?: string;
  badgeText?: string;
  submitLabel?: string;
  onFillDemo?: () => void;
  demoLabel?: string;
  backHref?: string;
  backLabel?: string;
}

const PORTAL_STYLES = `
.floo-signin {
  --tx: 0px;
  --ty: 0px;
  position: relative;
  min-height: 100svh;
  width: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: #080d17;
  color: #f8fafc;
  isolation: isolate;
}
.floo-signin .glow {
  position: absolute;
  left: 50%;
  top: 50%;
  width: min(1150px, 120vw);
  height: min(1150px, 120vw);
  transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty)));
  border-radius: 9999px;
  background: radial-gradient(
    circle at 50% 48%,
    rgba(2, 238, 255, 0.14) 0%,
    rgba(127, 160, 255, 0.09) 30%,
    rgba(75, 100, 191, 0.04) 55%,
    transparent 74%
  );
  filter: blur(28px);
  pointer-events: none;
  z-index: 0;
  transition: opacity 0.4s ease;
}
.floo-signin.is-hovering .glow {
  opacity: 0.95;
}
.floo-signin .rings {
  position: absolute;
  left: 50%;
  top: 50%;
  width: max(1250px, 118vmax);
  height: max(1250px, 118vmax);
  transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty)));
  pointer-events: none;
  z-index: 0;
  opacity: 0.85;
}
.floo-signin .rings .base {
  fill: none;
  stroke: rgba(180, 204, 240, 0.07);
  stroke-width: 1;
}
.floo-signin .rings .arc {
  fill: none;
  stroke: url(#floo-arc-gradient);
  stroke-width: 1.65;
  stroke-linecap: round;
  transform-box: view-box;
  transform-origin: 1000px 1000px;
  animation: floo-orbit var(--duration, 42s) linear infinite;
  opacity: 0.52;
}
.floo-signin .rings .arc.reverse {
  animation-direction: reverse;
}
.floo-signin .rings .wave {
  fill: none;
  stroke: rgba(127, 160, 255, 0.35);
  stroke-width: 1.25;
  transform-box: view-box;
  transform-origin: 1000px 1000px;
  animation: floo-wave 7.5s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
.floo-signin .rings .wave-b {
  animation-delay: -3.75s;
}
.floo-signin .top {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 22px 24px;
  max-width: 1280px;
  width: 100%;
  margin: 0 auto;
}
@media (min-width: 640px) {
  .floo-signin .top {
    padding: 28px 40px;
  }
}
.floo-signin .brand-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #f8fafc;
  text-decoration: none;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.02em;
}
.floo-signin .join {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
  color: #94a3b8;
}
.floo-signin .join a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #f8fafc;
  font-weight: 500;
  text-decoration: none;
  padding: 8px 14px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.04);
  transition: background-color 0.2s ease, border-color 0.2s ease;
}
.floo-signin .join a:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.28);
}
.floo-signin .col {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 420px;
  margin: 12px auto;
  padding: 32px 24px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  border-radius: 26px;
  background: rgba(13, 20, 34, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(22px);
}
@media (min-width: 640px) {
  .floo-signin .col {
    padding: 38px 34px;
  }
}
.floo-signin .mark {
  width: 48px;
  height: 48px;
  margin: 0 auto 18px;
  border-radius: 14px;
  background: linear-gradient(135deg, #1b2236 0%, #0e1422 100%);
  border: 1px solid rgba(255, 255, 255, 0.16);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #f8fafc;
  box-shadow: 0 10px 26px rgba(2, 238, 255, 0.14);
}
.floo-signin .mark .h1 {
  animation: floo-in-a 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
  transform-origin: center;
}
.floo-signin .mark .h2 {
  animation: floo-in-b 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
  transform-origin: center;
}
.floo-signin .rise {
  animation: floo-rise 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.floo-signin .field {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 50px;
  padding: 0 14px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.14);
  transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
}
.floo-signin .field:focus-within {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(127, 160, 255, 0.7);
  box-shadow: 0 0 0 3px rgba(127, 160, 255, 0.16);
}
.floo-signin .field .ic {
  width: 17px;
  height: 17px;
  color: #94a3b8;
  flex-shrink: 0;
}
.floo-signin .primary {
  position: relative;
  overflow: hidden;
  width: 100%;
  min-height: 50px;
  margin-top: 6px;
  border-radius: 9999px;
  background: #ffffff;
  color: #0f141c;
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: -0.01em;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: none;
  cursor: pointer;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease, box-shadow 0.25s ease;
}
.floo-signin .primary::after {
  content: "";
  position: absolute;
  top: 0;
  left: -50%;
  width: 40%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(127, 160, 255, 0.32), transparent);
  transform: skewX(-20deg);
  animation: floo-sweep 5.5s ease-in-out infinite;
  pointer-events: none;
}
.floo-signin .primary:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 12px 30px rgba(127, 160, 255, 0.25);
}
.floo-signin .primary:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}
.floo-signin .foot {
  position: relative;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px 24px;
  max-width: 1280px;
  width: 100%;
  margin: 0 auto;
  font-size: 12.5px;
  color: #94a3b8;
}
@media (min-width: 640px) {
  .floo-signin .foot {
    padding: 24px 40px;
  }
}
.floo-signin .foot nav {
  display: flex;
  align-items: center;
  gap: 18px;
}
.floo-signin .foot a {
  color: #94a3b8;
  text-decoration: none;
  transition: color 0.2s ease;
}
.floo-signin .foot a:hover {
  color: #f8fafc;
}
@media (prefers-reduced-motion: reduce) {
  .floo-signin .rings .arc,
  .floo-signin .rings .wave,
  .floo-signin .mark .h1,
  .floo-signin .mark .h2,
  .floo-signin .rise,
  .floo-signin .primary::after {
    animation: none !important;
  }
}
`;

export const ProSignInAnimation = ({
  email,
  password,
  onEmailChange,
  onPasswordChange,
  onSubmit,
  loading = false,
  errorMsg = "",
  heading = "Admin Portal Access.",
  subheading = "Sign in to manage rooms, reservations, gallery photography, and trek updates.",
  badgeText = "Annapurna Guest House CMS",
  submitLabel = "Sign In to Dashboard",
  onFillDemo,
  demoLabel,
  backHref = "/",
  backLabel = "Return to Homepage",
}: ProSignInAnimationProps) => {
  const portalRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Uncontrolled fallback state if rendered standalone (e.g. demo mode)
  const [internalEmail, setInternalEmail] = useState("");
  const [internalPassword, setInternalPassword] = useState("");

  const resolvedEmail = email !== undefined ? email : internalEmail;
  const resolvedPassword =
    password !== undefined ? password : internalPassword;

  useEffect(() => {
    const portal = portalRef.current;
    if (!portal) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    let frame = 0;
    let px = 0;
    let py = 0;
    let targetX = 0;
    let targetY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const animate = () => {
      px += (targetX - px) * 0.05;
      py += (targetY - py) * 0.05;

      portal.style.setProperty("--tx", `${px * -14}px`);
      portal.style.setProperty("--ty", `${py * -10}px`);

      frame = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={portalRef}
      className={`floo-signin ${hovering ? "is-hovering" : ""}`}
    >
      <style>{PORTAL_STYLES}</style>

      {/* Ambient Portal Glow */}
      <div className="glow" aria-hidden="true" />

      {/* Concentric Orbital Rings */}
      <svg className="rings" viewBox="0 0 2000 2000" aria-hidden="true">
        <defs>
          <linearGradient
            id="floo-arc-gradient"
            gradientUnits="userSpaceOnUse"
            x1="300"
            y1="300"
            x2="1700"
            y2="1700"
          >
            <stop stopColor="#02EEFF" />
            <stop offset="0.55" stopColor="#7FA0FF" />
            <stop offset="1" stopColor="#C49552" />
          </linearGradient>
        </defs>

        <circle className="wave" cx="1000" cy="1000" r="300" />
        <circle className="wave wave-b" cx="1000" cy="1000" r="300" />

        {RING_SIZES.map((radius, index) => {
          const length = 9 + (index % 3) * 5;

          return (
            <React.Fragment key={radius}>
              <circle className="base" cx="1000" cy="1000" r={radius} />
              <circle
                className={`arc ${index % 2 ? "reverse" : ""}`}
                cx="1000"
                cy="1000"
                r={radius}
                pathLength={100}
                strokeDasharray={`${length} ${100 - length}`}
                style={
                  {
                    "--duration": `${38 + index * 12}s`,
                    animationDelay: `${-index * 7.3}s`,
                  } as React.CSSProperties
                }
              />
            </React.Fragment>
          );
        })}
      </svg>

      {/* Clean Minimal Top Bar */}
      <header className="top">
        <Link href="/" className="brand-link">
          <svg
            viewBox="0 0 28 28"
            fill="none"
            className="w-5 h-5 text-[#C49552]"
            aria-hidden="true"
          >
            <path
              d="M3 22L10.5 9.5L15.5 17.5L19 12.5L25 22H3Z"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </svg>
          <span>Annapurna Guest House</span>
        </Link>

        <div className="join">
          <Link href={backHref}>
            <span>{backLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Center Animated Sign-In Card */}
      <main className="px-4 py-6 relative z-10">
        <div className="col">
          {/* Animated Emblem Mark */}
          <div className="mark rise" aria-hidden="true">
            <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6">
              <path
                className="h1"
                d="M3 22L10.5 9.5L15.5 17.5L19 12.5L25 22H3Z"
                stroke="#C49552"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <circle
                className="h2"
                cx="20.5"
                cy="7.5"
                r="2.2"
                fill="#7FA0FF"
              />
            </svg>
          </div>

          <div className="text-center mb-6 space-y-2 rise">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C49552]">
              {badgeText}
            </p>
            <h1 className="text-[26px] sm:text-[30px] font-medium tracking-[-0.035em] text-white leading-tight">
              {heading}
            </h1>
            <p className="text-[13.5px] leading-[1.6] text-slate-300/85">
              {subheading}
            </p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mb-4 p-3 rounded-[12px] bg-red-500/15 border border-red-400/30 text-red-200 text-[13px] flex items-center gap-2 rise"
            >
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form
            onSubmit={
              onSubmit ??
              ((e) => {
                e.preventDefault();
              })
            }
            className="space-y-3.5"
          >
            <div className="rise">
              <label
                htmlFor="admin-login-email"
                className="block text-[12px] font-medium text-slate-300 mb-1.5"
              >
                Admin Email Address
              </label>
              <div className="field">
                <Mail className="ic" aria-hidden="true" />
                <input
                  id="admin-login-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={resolvedEmail}
                  onChange={(e) =>
                    onEmailChange
                      ? onEmailChange(e.target.value)
                      : setInternalEmail(e.target.value)
                  }
                  placeholder="admin@annapurna.com"
                  className="w-full bg-transparent text-[14.5px] text-white placeholder-slate-400/70 focus:outline-none py-2.5"
                />
              </div>
            </div>

            <div className="rise">
              <label
                htmlFor="admin-login-password"
                className="block text-[12px] font-medium text-slate-300 mb-1.5"
              >
                Security Password
              </label>
              <div className="field">
                <Lock className="ic" aria-hidden="true" />
                <input
                  id="admin-login-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={resolvedPassword}
                  onChange={(e) =>
                    onPasswordChange
                      ? onPasswordChange(e.target.value)
                      : setInternalPassword(e.target.value)
                  }
                  placeholder="Enter password"
                  className="w-full bg-transparent text-[14.5px] text-white placeholder-slate-400/70 focus:outline-none py-2.5"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="p-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              onPointerEnter={() => setHovering(true)}
              onPointerLeave={() => setHovering(false)}
              className="primary rise"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>{submitLabel}</span>
                  <ArrowRight
                    className={`w-4 h-4 transition-transform duration-200 ${
                      hovering ? "translate-x-0.5" : ""
                    }`}
                  />
                </>
              )}
            </button>
          </form>

          {onFillDemo && demoLabel && (
            <div className="mt-6 pt-5 border-t border-white/10 text-center space-y-2 rise">
              <span className="text-[11px] uppercase tracking-[0.14em] text-slate-400 block">
                Demo Credentials
              </span>
              <button
                type="button"
                onClick={onFillDemo}
                className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/12 text-[12.5px] text-slate-200 transition-colors cursor-pointer"
              >
                {demoLabel}
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Footer Strip */}
      <footer className="foot">
        <span>Annapurna Base Camp · 4,130 m Management Portal</span>
        <nav aria-label="Legal">
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
      </footer>
    </div>
  );
};

export const Component = ProSignInAnimation;
