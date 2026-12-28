import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumb: string;
  parentBreadcrumb?: { label: string; href: string };
}

export function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumb,
  parentBreadcrumb,
}: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#060d1a] text-white border-b border-white/10">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#060d1a] via-[#060d1a]/90 to-[#060d1a]/60"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-5">
          <Link href="/" className="hover:text-[#d9b55b] transition-colors">
            Home
          </Link>
          {parentBreadcrumb && (
            <>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link href={parentBreadcrumb.href} className="hover:text-[#d9b55b] transition-colors">
                {parentBreadcrumb.label}
              </Link>
            </>
          )}
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-slate-200">{breadcrumb}</span>
        </nav>

        <div className="flex items-center gap-3 mb-2">
          <span className="h-1 w-8 rounded-full bg-[#d9b55b]" />
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#d9b55b] font-semibold">
            {eyebrow}
          </p>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-white">
          {title}
        </h1>

        {description && (
          <p className="mt-3 max-w-3xl text-base sm:text-lg text-slate-300 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
