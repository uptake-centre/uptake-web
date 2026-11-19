"use client";

import { useEffect, useRef, useState } from "react";
import { PlayIcon, XIcon } from "@phosphor-icons/react";

// Opens a YouTube video in a dialog. When no video id is set yet (client has
// not sent the video), the dialog says it is coming soon instead of failing.
export default function VideoButton({
  videoId,
  label,
  soonText,
  closeLabel,
  variant = "link",
  children,
}: {
  videoId: string;
  label: string;
  soonText: string;
  closeLabel: string;
  variant?: "link" | "poster";
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <>
      {variant === "poster" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={label}
          className="group relative block w-full overflow-hidden rounded-panel text-left"
        >
          {children}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-accent-ink hover:underline underline-offset-4"
        >
          <span className="grid size-7 place-items-center rounded-full bg-accent-soft">
            <PlayIcon weight="fill" className="size-3.5" />
          </span>
          {label}
        </button>
      )}

      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialog.current && setOpen(false)}
        className="m-auto w-[min(92vw,960px)] rounded-panel bg-transparent p-0 backdrop:bg-black/70"
      >
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={closeLabel}
            className="absolute -top-12 right-0 grid size-10 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <XIcon className="size-5" />
          </button>
          {open && videoId ? (
            <div className="aspect-video w-full overflow-hidden rounded-panel bg-black">
              <iframe
                className="size-full"
                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                title={label}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="grid aspect-video w-full place-items-center rounded-panel bg-surface px-6 text-center text-ink-soft">
              {soonText}
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
