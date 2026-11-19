import { BRAND } from "@/lib/site";

// Placeholder wordmark until the client sends the real logo.
export default function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        aria-hidden
        className="grid size-9 place-items-center rounded-[10px] bg-accent font-display text-lg font-bold text-on-accent"
      >
        U
      </span>
      <span className="font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-ink">{BRAND}</span>
    </span>
  );
}
