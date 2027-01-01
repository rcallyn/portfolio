import Image from "next/image";
import Link from "next/link";
import { Figure } from "@/components/Figure";
import { MagneticLink } from "@/components/MagneticLink";
import { Pipeline } from "@/components/Pipeline";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

const roles = [
  { title: "House Manager", when: "2026 to 2027", text: "Run repairs, supplies and weekly code inspections for a 22-resident house." },
  { title: "Recruitment Chair", when: "Nov. 2025 to now", text: "Led a committee that brought in 34 members over two terms and 16 events." },
  { title: "Brotherhood Events Chair", when: "2025 to 2026", text: "Planned about 20 events in a year for a 74-member chapter." },
  { title: "Parents Weekend Chair", when: "Spring 2026", text: "Ran a $10K Masters-themed weekend for 300 guests." },
];

const skills = [
  { name: "Lab and bench", list: "Oscilloscopes, multimeters, soldering, op amps, BJTs, MOSFETs, diodes, passives" },
  { name: "Design tools", list: "Multisim, Vivado, SolidWorks, Arduino, basic Linux" },
  { name: "Languages", list: "Verilog, C, Python, Java" },
  { name: "AI tools", list: "Claude API, Claude Code" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-text">
            <h1>{site.name}</h1>
            <p>
              Computer engineering student at Penn State. I design circuits and processors, and I
              make software I use every day.
            </p>
            <div className="hero-links">
              <MagneticLink className="btn" href="#projects">
                See projects
              </MagneticLink>
              <Link className="btn ghost" href="/resume">
                Resume
              </Link>
            </div>
          </div>
          <Link href="/projects/audio-processor" className="hero-shot">
            <Image
              src="/images/audio-pcb.jpg"
              width={1350}
              height={807}
              alt="Circuit board I soldered, with audio jacks, three knobs and lit LEDs"
              sizes="(max-width: 900px) 100vw, 58vw"
              priority
            />
            <span>An audio processor I built and soldered</span>
          </Link>
        </div>
      </section>

      <section id="projects" className="wrap projects" aria-label="Projects">
        {projects.map((p) => (
          <article key={p.slug} className={`project p-${p.slug}`}>
            <div className="project-text">
              <h2>
                <Link href={`/projects/${p.slug}`}>{p.title}</Link>
              </h2>
              <p className="when">{p.when}</p>
              <p>{p.summary}</p>
              <p className="tools">{p.tools.join(", ")}</p>
              <p className="project-links">
                <Link href={`/projects/${p.slug}`} aria-label={`Read more about ${p.title}`}>
                  Read more
                </Link>
                {p.links?.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener">
                    {l.label}
                  </a>
                ))}
              </p>
            </div>
            <div className="project-media">
              {p.slug === "mips-processor" ? (
                <Pipeline />
              ) : (
                <Figure shot={p.cover} sizes="(max-width: 900px) 100vw, 62vw" />
              )}
            </div>
          </article>
        ))}
        <article className="project small">
          <h2>Servo turret</h2>
          <p className="when">January 2024</p>
          <p>
            I enjoy the video game Rust, and while playing it I looked at its turret and thought, “I
            want to build one.” Mine is 3D-printed and hand-painted, and it rotates on its own under
            Arduino servo control. I put it together from existing models and code.
          </p>
        </article>
      </section>

      <section id="experience" className="band">
        <div className="wrap cols">
          <div>
            <h2>Leadership and work</h2>
            <h3 className="org">Phi Gamma Delta (FIJI), Penn State</h3>
            <dl className="roles">
              {roles.map((r) => (
                <div key={r.title}>
                  <dt>
                    {r.title} <span>{r.when}</span>
                  </dt>
                  <dd>{r.text}</dd>
                </div>
              ))}
            </dl>
            <h3 className="org">Bleachers Grill, Cedarcrest Golf Course</h3>
            <dl className="roles">
              <div>
                <dt>
                  Server <span>Summers 2025 and 2026</span>
                </dt>
                <dd>Looked after guests in a busy restaurant, working with the kitchen and floor staff.</dd>
              </div>
            </dl>
          </div>
          <div>
            <h2>Education</h2>
            <h3 className="org">Penn State, University Park</h3>
            <p>
              B.S. Computer Engineering, expected May 2028
              <br />
              Minor in AI Engineering
              <br />
              GPA 3.48
            </p>
            <p>Dean’s List, fall 2024 and fall 2025. Four-year Penn State Engineering Scholarship.</p>
            <p className="quiet">
              Coursework: Electronic Circuit Design, Circuits and Devices, Digital Design, Computer
              Organization and Design, Electricity and Magnetism, Communication Networks, Systems
              Programming, Probability and Stochastic Processes.
            </p>
            <h2>Certifications and awards</h2>
            <ul className="plain">
              <li>Semiconductor Fabrication 101, from Purdue, Intel and UT Austin (2026)</li>
              <li>Certified SolidWorks Professional (2023)</li>
              <li>Hummel Fishburn Award for Leadership Not on Cabinet, FIJI</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap skills" aria-labelledby="skills-h">
        <h2 id="skills-h">Skills</h2>
        <dl>
          {skills.map((s) => (
            <div key={s.name}>
              <dt>{s.name}</dt>
              <dd>{s.list}</dd>
            </div>
          ))}
        </dl>
        <p className="quiet">Away from the bench: 3D printing, building PCs, hiking, fitness and soccer.</p>
      </section>
    </>
  );
}
