import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/layout/Container";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt: string;
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
}

export function PageHeader({
  title,
  description,
  imageSrc,
  imageAlt,
  breadcrumbs,
  eyebrow,
}: PageHeaderProps) {
  return (
    <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-44 lg:pb-28 overflow-hidden bg-[#09151D]">
      <div className="absolute inset-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          className="object-cover object-center opacity-50"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(9,21,29,0.75) 0%, rgba(9,21,29,0.5) 50%, rgba(9,21,29,0.88) 100%)",
          }}
        />
      </div>

      <Container className="relative z-10">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#B7C5CE]">
            <li>
              <Link
                href="/"
                className="hover:text-white transition-colors min-h-[44px] inline-flex items-center"
              >
                Home
              </Link>
            </li>
            {breadcrumbs.map((item, idx) => (
              <li key={idx} className="inline-flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-[#697781]" />
                {item.href ? (
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors min-h-[44px] inline-flex items-center"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-white font-medium">{item.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {eyebrow && (
          <p className="text-editorial-label text-[#F2B465] mb-3">{eyebrow}</p>
        )}

        <h1 className="text-page-heading text-[#F5F7F8] max-w-4xl">{title}</h1>

        {description && (
          <p className="mt-5 text-base sm:text-lg text-[#B7C5CE] max-w-[60ch] leading-[1.7]">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
