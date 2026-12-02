import Image from "next/image";

/*
  Campus street map for the hero card, in place of a Google Maps embed.
  public/images/campus-map.svg is drawn like a light map tile: the canal and
  bridge from Rampura, Aftabnagar's road grid and building footprints, and the
  pin on Block G at the Main Road. The layout is approximate, not a survey.
  It is light in both themes. The "Open in Google Maps" strip under it links
  to the real map.
*/
export default function CampusMap({ label, className }: { label: string; className?: string }) {
  return (
    <Image
      src="/images/campus-map.svg"
      alt={label}
      width={600}
      height={435}
      unoptimized
      priority
      className={`object-cover ${className ?? ""}`}
    />
  );
}
