import { CheckIcon, SealCheckIcon } from "@phosphor-icons/react/ssr";
import Reveal from "@/components/ui/Reveal";
import VideoButton from "@/components/ui/VideoButton";
import type { Dict } from "@/content";
import { VIDEOS } from "@/lib/site";

export default function Teachers({ t }: { t: Dict }) {
  return (
    <section id="teachers" className="section container-page">
      <Reveal>
        <h2 className="h2 max-w-2xl">{t.teachers.title}</h2>
      </Reveal>

      {/* Teacher cards show once real profiles are added to the dictionaries. */}
      {t.teachers.people.length ? (
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {t.teachers.people.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08} className="flex flex-col rounded-panel border border-line bg-surface p-7 md:p-8">
            <div className="flex items-center gap-4">
              {/* TODO: replace with teacher photo (square, min 400x400) */}
              <span
                aria-hidden
                className="grid size-16 shrink-0 place-items-center rounded-full bg-accent-soft font-display text-xl font-semibold text-accent-ink"
              >
                {p.initials}
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-ink">{p.name}</h3>
                <p className="mt-0.5 flex items-start gap-1.5 text-sm font-medium text-accent-ink">
                  <SealCheckIcon weight="fill" className="mt-0.5 size-4 shrink-0" />
                  {p.role}
                </p>
              </div>
            </div>
            <ul className="mt-6 grid gap-2.5">
              {p.points.map((pt) => (
                <li key={pt} className="flex gap-2.5 text-ink-soft">
                  <CheckIcon weight="bold" className="mt-1.5 size-4 shrink-0 text-accent" />
                  {pt}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-7">
              <VideoButton
                videoId={VIDEOS.teachers[i] ?? ""}
                label={t.teachers.videoLabel}
                soonText={t.video.soon}
                closeLabel={t.video.close}
              />
            </div>
          </Reveal>
        ))}
      </div>
      ) : null}

      <Reveal className={t.teachers.people.length ? "mt-16" : "mt-10"}>
        <h3 className="font-display text-xl font-semibold text-ink">{t.teachers.credentialsTitle}</h3>
        <ul className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2">
          {t.teachers.credentials.map((c) => (
            <li key={c} className="flex gap-3 text-ink-soft">
              <SealCheckIcon className="mt-1 size-5 shrink-0 text-accent" />
              {c}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
