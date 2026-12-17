"use client";

import React from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider
      attribute="data-admin-theme"
      defaultTheme="light"
      enableSystem
      storageKey="abc_admin_theme"
      disableTransitionOnChange
    >
      <div
        data-admin-root=""
        className={`${geistSans.variable} ${geistMono.variable} admin-shell min-h-screen`}
      >
        {children}
      </div>
    </ThemeProvider>
  );
}
