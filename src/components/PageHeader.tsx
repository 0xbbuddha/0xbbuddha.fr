import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

export type BreadcrumbItem = {
  label: React.ReactNode;
  href?: string;
};

export type PageStat = {
  label: React.ReactNode;
  value: React.ReactNode;
};

export type PageLogo = {
  src: string;
  alt: string;
};

interface PageHeaderProps {
  id?: string;
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  stats?: PageStat[];
  actions?: React.ReactNode;
  logo?: PageLogo;
  className?: string;
}

export function PageHeader({
  id,
  eyebrow,
  title,
  description,
  breadcrumbs,
  stats,
  actions,
  logo,
  className,
}: PageHeaderProps) {
  return (
    <header
      id={id}
      className={`mb-8 border-b border-border pb-6 ${className ?? ""}`}
    >
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav className="mb-3 flex flex-wrap items-center gap-1 text-xs text-muted-foreground">
          {breadcrumbs.map((crumb, index) => (
            <span key={index} className="flex items-center gap-1">
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="transition-colors hover:text-foreground"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-foreground/70">{crumb.label}</span>
              )}
              {index < breadcrumbs.length - 1 && (
                <ChevronRight className="size-3 text-muted-foreground/40" />
              )}
            </span>
          ))}
        </nav>
      )}

      <div className="flex items-start justify-between gap-6">
        <div className="min-w-0 flex-1">
          {eyebrow && (
            <p className="mb-2 text-[11px] font-mono tracking-wide text-primary">
              {eyebrow}
            </p>
          )}

          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {title}
          </h1>

          <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>

          {stats && stats.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
              {stats.map((stat, index) => (
                <div key={index} className="text-xs text-muted-foreground">
                  <span className="text-muted-foreground/60">{stat.label}: </span>
                  <span>{stat.value}</span>
                </div>
              ))}
            </div>
          )}

          {actions && <div className="mt-5 flex flex-wrap gap-3">{actions}</div>}
        </div>

        {logo && (
          <Image
            src={logo.src}
            alt={logo.alt}
            width={104}
            height={104}
            className="hidden size-[104px] shrink-0 rounded-xl border border-border object-cover sm:block"
            priority
          />
        )}
      </div>
    </header>
  );
}
