import { cn } from "@/lib/cn";

/**
 * CertRamp mark: six rising bars, the six tests that grow with you.
 * One blue family, T1 white and every step darker (the same ramp as the charts).
 * `invert` is for light backgrounds without the navy tile, where T1 needs a visible tint.
 */
export function LogoMark({ className, invert }: { className?: string; invert?: boolean }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8", className)} aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="9" className={invert ? "fill-white" : "fill-navy-900"} />
      <rect x="5.4" y="20" width="2.6" height="5" rx="1.3" className={invert ? "fill-line-strong" : "fill-ramp-1"} />
      <rect x="9" y="17.5" width="2.6" height="7.5" rx="1.3" className="fill-ramp-2" />
      <rect x="12.6" y="15" width="2.6" height="10" rx="1.3" className="fill-ramp-3" />
      <rect x="16.2" y="12.5" width="2.6" height="12.5" rx="1.3" className="fill-ramp-4" />
      <rect x="19.8" y="10" width="2.6" height="15" rx="1.3" className="fill-ramp-5" />
      <rect x="23.4" y="6.5" width="2.6" height="18.5" rx="1.3" className={invert ? "fill-ramp-6" : "fill-accent-600"} />
    </svg>
  );
}

/** `onDark`: white wordmark for the navy header and footer. `invert`: mark on a white tile. */
export function Logo({ invert, onDark, className }: { invert?: boolean; onDark?: boolean; className?: string }) {
  const light = invert || onDark;
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark invert={invert} />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-[1.1875rem] font-bold tracking-[-0.03em]", light ? "text-white" : "text-ink")}>
          CertRamp
        </span>{" "}
        <span
          className={cn(
            "mt-0.5 font-display text-[0.625rem] font-semibold uppercase tracking-[0.22em]",
            light ? "text-white/55" : "text-muted",
          )}
        >
          Learning
        </span>
      </span>
    </span>
  );
}
