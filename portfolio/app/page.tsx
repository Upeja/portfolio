import Image from "next/image";
import { AmbientBackground } from "@/components/AmbientBackground";
import { CvIcon, GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/Icons";
import { PageMotion } from "@/components/PageMotion";
import { SkillLogo } from "@/components/SkillLogos";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  beyond,
  education,
  experience,
  featured,
  languages,
  profile,
  projects,
  skills,
  type Project,
} from "@/lib/data";

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="stack" aria-label="Technologies used">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}

function ProjectLink({ project }: { project: Project }) {
  if (!project.href) return null;
  return (
    <p style={{ margin: "1rem 0 0" }}>
      <a className="link-inline" href={project.href} target="_blank" rel="noopener noreferrer">
        View {project.name} on GitHub
      </a>
    </p>
  );
}

export default function Home() {
  return (
    <>
      <AmbientBackground />
      <PageMotion />
      <header className="site-header">
        <nav className="wrap nav" aria-label="Main">
          <a href="#top" className="display" style={{ fontWeight: 800, textDecoration: "none" }}>
            Upeja Perera
          </a>
          <div className="nav-links">
            <a href="#experience" className="hide-sm">Experience</a>
            <a href="#projects" className="hide-sm">Projects</a>
            <a href="#skills" className="hide-sm">Skills</a>
            <a href="#contact">Contact</a>
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="wrap hero" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div className="hero-content">
              <h1 id="hero-title" className="display">
                Upeja
                <br />
                Perera
              </h1>
              <p className="role">{profile.role}, {profile.location}</p>
              <p className="tagline measure">{profile.tagline}</p>
              <div className="hero-links">
                <a className="btn btn-primary" href="#projects">See my projects</a>
                <a className="btn btn-ghost" href={profile.cv} download>Download CV</a>
              </div>
            </div>
            {profile.photo && (
              <div className="hero-media">
                <Image
                  className="hero-photo"
                  src={profile.photo}
                  alt="Upeja Perera working at his laptop"
                  width={640}
                  height={640}
                  priority
                />
              </div>
            )}
          </div>
        </section>

        <section className="section" aria-labelledby="about-title" style={{ marginTop: "clamp(3rem, 7vw, 5rem)" }}>
          <div className="wrap">
            <h2 id="about-title" className="section-title">About</h2>
            <div className="about-card">
              <ul className="bullets measure">
                {profile.about.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="muted" style={{ fontSize: "1rem", margin: "1.25rem 0 0" }}>
                Languages: {languages}.
              </p>
            </div>
          </div>
        </section>

        <section id="experience" className="section" aria-labelledby="exp-title">
          <div className="wrap">
            <h2 id="exp-title" className="section-title">Experience at HardTalk</h2>
            <ol className="timeline">
              {experience.map((r) => (
                <li key={r.title}>
                  <h3>{r.title}</h3>
                  <p className="period">
                    {r.period}
                    {r.note ? `. ${r.note}` : ""}
                  </p>
                  <ul className="bullets measure">
                    {r.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="projects" className="section" aria-labelledby="proj-title">
          <div className="wrap">
            <h2 id="proj-title" className="section-title">Projects</h2>
            <article className="feature">
              <h3>{featured.name}</h3>
              <p className="measure" style={{ margin: "0.5rem 0 1rem" }}>{featured.summary}</p>
              <ul className="bullets measure">
                {featured.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <Stack items={featured.stack} />
              <ProjectLink project={featured} />
            </article>
            <div className="projects-grid">
              {projects.map((p) => (
                <article key={p.name} className="project-row">
                  <h3>{p.name}</h3>
                  <p className="summary measure">{p.summary}</p>
                  <ul className="bullets measure">
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <Stack items={p.stack} />
                  <ProjectLink project={p} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section" aria-labelledby="skills-title">
          <div className="wrap">
            <h2 id="skills-title" className="section-title">Skills</h2>
            <div className="skills-groups">
              {skills.map((group, groupIdx) => {
                const repeatCount = group.items.length < 6 ? 2 : 1;
                const halfItems = Array.from({ length: repeatCount }, () => group.items).flat();
                return (
                  <div key={group.group} className="skills-group">
                    <h3 className="skill-group-title">{group.group}</h3>
                    <div className="skills-marquee" aria-label={group.group}>
                      <div
                        className="skills-track"
                        style={{ animationDuration: `${22 + (groupIdx % 3) * 4}s` }}
                      >
                        {[0, 1].map((dup) => (
                          <ul
                            key={dup}
                            className="skills-row"
                            aria-hidden={dup === 1 ? "true" : undefined}
                          >
                            {halfItems.map((item, idx) => (
                              <li key={`${dup}-${idx}-${item}`} className="skill-logo-item">
                                <button
                                  type="button"
                                  className="skill-logo-btn"
                                  aria-label={item}
                                  tabIndex={dup === 1 || idx >= group.items.length ? -1 : undefined}
                                >
                                  <SkillLogo name={item} />
                                  <span className="skill-logo-tooltip">{item}</span>
                                </button>
                              </li>
                            ))}
                          </ul>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="edu-title">
          <div className="wrap">
            <h2 id="edu-title" className="section-title">Education and certificates</h2>
            <ul className="entries">
              {education.map((e) => (
                <li key={e.title}>
                  <h3>{e.title}</h3>
                  <p className="period" style={{ margin: "0.25rem 0 0.4rem" }}>
                    {e.where}. {e.period}.
                  </p>
                  <p>{e.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" aria-labelledby="lead-title">
          <div className="wrap">
            <h2 id="lead-title" className="section-title">Leadership</h2>
            <ul className="entries">
              {beyond.map((b) => (
                <li key={b.title}>
                  <h3>{b.title}</h3>
                  <p className="period" style={{ margin: "0.25rem 0 0.4rem" }}>{b.period}</p>
                  <p>{b.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="section" aria-labelledby="contact-title">
          <div className="wrap">
            <h2 id="contact-title" className="section-title">{profile.name}</h2>
            <div className="contact-icons">
              <a
                className="icon-btn"
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                title="Chat on WhatsApp"
              >
                <WhatsAppIcon width={20} height={20} />
              </a>
              <a
                className="icon-btn"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn profile"
              >
                <LinkedInIcon width={20} height={20} />
              </a>
              <a
                className="icon-btn"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                title="GitHub profile"
              >
                <GitHubIcon width={20} height={20} />
              </a>
              <a
                className="icon-btn"
                href={profile.cv}
                download
                aria-label="Download CV"
                title="Download CV"
              >
                <CvIcon width={20} height={20} />
              </a>
            </div>
            <p style={{ margin: "1.25rem 0 0" }}>
              <a className="contact-email-plain" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap">&copy; 2026 {profile.name}. Built with Next.js and TypeScript.</div>
      </footer>
    </>
  );
}
