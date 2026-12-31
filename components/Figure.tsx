import Image from "next/image";
import type { Shot } from "@/lib/projects";

export function Figure({ shot, sizes, priority }: { shot: Shot; sizes: string; priority?: boolean }) {
  return (
    <figure className="figure">
      <Image
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        sizes={sizes}
        priority={priority}
      />
      <figcaption>{shot.caption}</figcaption>
    </figure>
  );
}
