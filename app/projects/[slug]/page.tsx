import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Figure } from "@/components/Figure";
import { KaraokeSwitch } from "@/components/KaraokeSwitch";
import { Pipeline } from "@/components/Pipeline";
import { getProject, projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const { src, width, height } = p.cover;
  return {
    title: p.title,
    description: p.summary,
    openGraph: { title: p.title, description: p.summary, images: [{ url: src, width, height }] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  return (
    <article className="wrap detail">
      <Link href="/#projects" className="back">
        All projects
      </Link>
      <h1>{p.title}</h1>
      <p className="lede">{p.summary}</p>
      <p className="tools">
        {p.when}. {p.tools.join(", ")}.
      </p>
      {p.links && (
        <p className="detail-links">
          {p.links.map((l) => (
            <a key={l.href} className="btn" href={l.href} target="_blank" rel="noopener">
              {l.label}
            </a>
          ))}
        </p>
      )}
      <Figure shot={p.cover} sizes="(max-width: 1200px) 100vw, 1160px" priority />
      {slug === "mips-processor" && (
        <section className="demo">
          <h2>Step through it</h2>
          <p>
            One instruction, then four that all need its result, recreated from my simulation. Watch
            what happens in cycles 4 and 5.
          </p>
          <Pipeline />
        </section>
      )}
      {slug === "audio-processor" && (
        <section className="demo">
          <h2>Flip the switch</h2>
          <p>
            The board has a real switch that does this. Turn it on to see how subtracting one channel
            from the other removes the vocal. The signals here are simplified.
          </p>
          <KaraokeSwitch />
        </section>
      )}
      <div className="detail-body">
        {p.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            <div>
              {s.body && <p>{s.body}</p>}
              {s.stages && (
                <ol className="stages">
                  {s.stages.map((x) => (
                    <li key={x.name}>
                      <h3>{x.name}</h3>
                      <p>{x.text}</p>
                      <p className="quiet">{x.values}</p>
                    </li>
                  ))}
                </ol>
              )}
              {s.points && (
                <ul>
                  {s.points.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>
      {p.shots.length > 0 && (
        <div className={`shots ${p.shots.length > 1 ? "two" : ""}`}>
          {p.shots.map((s) => (
            <Figure key={s.src} shot={s} sizes="(max-width: 900px) 100vw, 60vw" />
          ))}
        </div>
      )}
      <Link href={`/projects/${next.slug}`} className="next">
        Next project: <strong>{next.title}</strong>
      </Link>
    </article>
  );
}
