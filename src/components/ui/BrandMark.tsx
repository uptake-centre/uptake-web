import Image from "next/image";
import { BRAND } from "@/lib/site";

// Logo icon mark (bars + open book) with the stacked wordmark from the brand
// logo: UPTAKE bold on top, LEARNING and CENTRE below in a lighter weight.
export default function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image src="/images/uptake-mark.png" alt="" aria-hidden width={263} height={369} priority className="h-11 w-auto" />
      <span className="flex flex-col font-display uppercase leading-none">
        <span className="sr-only">{BRAND}</span>
        <span aria-hidden className="text-[1.3rem] font-extrabold tracking-[0.01em] text-accent-strong dark:text-accent">Uptake</span>
        <span aria-hidden className="mt-[3px] text-[0.72rem] font-normal tracking-[0.09em] text-ink">Learning</span>
        <span aria-hidden className="mt-[2px] text-[0.72rem] font-normal tracking-[0.09em] text-ink">Centre</span>
      </span>
    </span>
  );
}
