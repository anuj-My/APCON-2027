import type { CSSProperties } from "react";
import Image from "next/image";

/** A portrait in a pointed Mughal arch. Shows a silhouette until a photograph is supplied. `ground` matches the arch to a photograph whose background is not white. */
export function ArchPortrait({ photo, ground, sizes = "260px", priority }: { photo?: string; ground?: string; sizes?: string; priority?: boolean }) {
  return (
    <span className="arch-portrait" aria-hidden="true">
      <span className="arch-window" style={ground ? { "--photo-ground": ground } as CSSProperties : undefined}>
        {photo
          ? <Image src={photo} alt="" fill sizes={sizes} priority={priority} />
          : <svg viewBox="0 0 200 240"><circle cx="100" cy="118" r="33" /><path d="M32 240c0-52 28-78 68-78s68 26 68 78Z" /></svg>}
      </span>
      <svg className="arch-outline" viewBox="0 0 200 240"><path d="M4 238V112C4 62 66 56 100 6c34 50 96 56 96 106v126Z" /></svg>
    </span>
  );
}
