import Image from "next/image";
import { BRAND } from "@/lib/site";

// Logo icon mark (bars + open book) from the brand logo, with the wordmark beside it.
export default function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image src="/images/uptake-mark.png" alt="" aria-hidden width={263} height={369} priority className="h-9 w-auto" />
      <span className="font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-ink">{BRAND}</span>
    </span>
  );
}
