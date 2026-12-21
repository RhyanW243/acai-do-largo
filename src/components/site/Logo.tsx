import { business } from "@/config/business";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-10", className)} aria-hidden="true">
      <defs>
        <linearGradient id="logo-berry" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--primary-glow)" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="var(--secondary)" />
      <circle cx="32" cy="35" r="17" fill="url(#logo-berry)" />
      <circle cx="26" cy="29" r="4.5" fill="var(--foreground)" opacity=".35" />
      <path d="M32 18c0-6 4-9 10-9 0 6-4 9-10 9z" fill="var(--foreground)" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold tracking-tight">{business.name}</span>
        <span className="mt-1 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
          {business.cityState}
        </span>
      </span>
    </span>
  );
}
