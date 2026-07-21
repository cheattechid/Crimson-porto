"use client";

import {
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Asterisk,
  Blocks,
  Braces,
  Code2,
  Compass,
  Container,
  Database,
  Figma,
  FileCode2,
  Github,
  GitBranch,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  PenTool,
  Rocket,
  Search,
  ServerCog,
  Smartphone,
  Workflow,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import type { PortfolioContent } from "@/content/types";
import styles from "./styles.module.css";

const PALETTES = {
  indigo: { ink: "#57121B", signal: "#D53A48", rgb: "213 58 72" },
  pink: { ink: "#7B1515", signal: "#D52B2B", rgb: "213 43 43" },
  lime: { ink: "#773015", signal: "#D05A2A", rgb: "208 90 42" },
} as const;

const PROCESS = [
  { title: "Research", copy: "Context before concepts.", icon: Search },
  { title: "Plan", copy: "Clarity before velocity.", icon: Compass },
  { title: "Design", copy: "Systems before screens.", icon: PenTool },
  { title: "Develop", copy: "Quality in every layer.", icon: Code2 },
  { title: "Deploy", copy: "Ship, observe, improve.", icon: Rocket },
] as const;

const TOOL_ICONS = [Smartphone, FileCode2, Blocks, Database, ServerCog, Container, GitBranch, Figma, Braces, Workflow];
const SERVICE_ICONS = { code: Code2, layout: Layers3, system: ServerCog } as const;

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 42 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.78, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function AtelierImage({
  src,
  fallback,
  alt,
  className,
  eager = false,
}: {
  src: string;
  fallback: string;
  alt: string;
  className: string;
  eager?: boolean;
}) {
  const [activeSrc, setActiveSrc] = useState(src || fallback);

  useEffect(() => setActiveSrc(src || fallback), [fallback, src]);

  return (
    // Customer URLs are validated by portfolio-content@2; the local fallback keeps the composition intact.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={activeSrc}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => {
        if (activeSrc !== fallback) setActiveSrc(fallback);
      }}
    />
  );
}

function AnimatedNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(value || "—");

  useEffect(() => {
    setDisplay(value || "—");
    const match = value.match(/\d+(?:[.,]\d+)?/);
    if (!match || !inView || reduceMotion) return;

    const target = Number(match[0].replace(",", "."));
    if (!Number.isFinite(target)) return;
    const prefix = value.slice(0, match.index ?? 0);
    const suffix = value.slice((match.index ?? 0) + match[0].length);
    let frame = 0;
    let start = 0;

    const tick = (time: number) => {
      if (!start) start = time;
      const progress = Math.min((time - start) / 1050, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(`${prefix}${Math.round(target * eased)}${suffix}`);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion, value]);

  return <span ref={ref}>{display}</span>;
}

function MagneticLink({ href, children }: { href: string; children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 240, damping: 17 });
  const springY = useSpring(y, { stiffness: 240, damping: 17 });

  const move = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    if (reduceMotion) return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * 0.13);
    y.set((event.clientY - box.top - box.height / 2) * 0.13);
  };

  return (
    <motion.a
      href={href}
      className={styles.primaryCta}
      style={reduceMotion ? undefined : { x: springX, y: springY }}
      onPointerMove={move}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.a>
  );
}

function SectionIntro({ number, label, title }: { number: string; label: string; title: string }) {
  return (
    <div className={styles.sectionIntro}>
      <div className={styles.sectionMeta}>
        <span>{number}</span>
        <span>{label}</span>
      </div>
      <h2>{title}</h2>
    </div>
  );
}

function ProjectArtwork({ index, title }: { index: number; title: string }) {
  const shortTitle = title.replace(/\s+/g, " ").trim() || `Project ${index + 1}`;

  if (index % 4 === 0) {
    return (
      <div className={`${styles.projectArtwork} ${styles.artworkOne}`} aria-hidden="true">
        <div className={styles.mobileShell}>
          <span className={styles.mobileNotch} />
          <span className={styles.uiKicker}>Mentor / 001</span>
          <strong>{shortTitle}</strong>
          <span className={styles.uiPortrait} />
          <span className={styles.uiLine} />
          <span className={styles.uiLineShort} />
        </div>
        <span className={styles.artIndex}>A—01</span>
      </div>
    );
  }

  if (index % 4 === 1) {
    return (
      <div className={`${styles.projectArtwork} ${styles.artworkTwo}`} aria-hidden="true">
        <div className={styles.dashboardShell}>
          <div className={styles.dashboardTop}><span /><span /></div>
          <div className={styles.dashboardBody}>
            <aside><span /><span /><span /><span /></aside>
            <div><b>{shortTitle}</b><span className={styles.chart} /><span className={styles.dataRow} /><span className={styles.dataRow} /></div>
          </div>
        </div>
        <span className={styles.verticalCaption}>OPERATIONS / SYSTEM</span>
      </div>
    );
  }

  if (index % 4 === 2) {
    return (
      <div className={`${styles.projectArtwork} ${styles.artworkThree}`} aria-hidden="true">
        <span className={styles.receiptTitle}>{shortTitle}</span>
        <div className={styles.receipt}>
          <span>ORDER #2408</span><b>Atelier Coffee</b><i /><i /><i /><strong>TOTAL 128.000</strong>
        </div>
        <div className={styles.posPanel}><span>01</span><span>02</span><span>03</span><span>04</span></div>
      </div>
    );
  }

  return (
    <div className={`${styles.projectArtwork} ${styles.artworkFour}`} aria-hidden="true">
      <div className={styles.portalMark}>S/D</div>
      <div className={styles.portalCopy}><span>DIGITAL SYSTEM</span><strong>{shortTitle}</strong><i /></div>
      <span className={styles.portalGrid} />
    </div>
  );
}

function ProjectMedia({ src, index, title }: { src: string; index: number; title: string }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);

  if (!src || failed) return <ProjectArtwork index={index} title={title} />;

  return (
    <div className={styles.customerProjectImage}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={`${title || `Project ${index + 1}`} project preview`}
        className={styles.projectImage}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function externalLabel(url: string) {
  if (!url) return "Add link";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "External link";
  }
}

export function CrimsonAtelierRenderer({ content }: { content: PortfolioContent }) {
  const reduceMotion = useReducedMotion();
  const palette = PALETTES[content.theme.accent];
  const cursorX = useMotionValue(-300);
  const cursorY = useMotionValue(-300);
  const cursorSmoothX = useSpring(cursorX, { stiffness: 360, damping: 34, mass: 0.35 });
  const cursorSmoothY = useSpring(cursorY, { stiffness: 360, damping: 34, mass: 0.35 });
  const portraitInputX = useMotionValue(0);
  const portraitInputY = useMotionValue(0);
  const portraitX = useSpring(useTransform(portraitInputX, [-1, 1], [-16, 16]), { stiffness: 95, damping: 19 });
  const portraitY = useSpring(useTransform(portraitInputY, [-1, 1], [-10, 10]), { stiffness: 95, damping: 19 });
  const principles = content.journey.slice(0, 5);
  const websiteUrl = content.socials.linkedin || content.socials.github || content.socials.instagram;
  const qrValue = websiteUrl || (content.profile.email ? `mailto:${content.profile.email}` : "https://cheattech.id");
  const cssVariables = {
    "--atelier-ink": palette.ink,
    "--atelier-signal": palette.signal,
    "--atelier-rgb": palette.rgb,
    colorScheme: "dark",
  } as CSSProperties;

  const movePortrait = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const box = event.currentTarget.getBoundingClientRect();
    portraitInputX.set(((event.clientX - box.left) / box.width - 0.5) * 2);
    portraitInputY.set(((event.clientY - box.top) / box.height - 0.5) * 2);
  };

  return (
    <div
      className={styles.root}
      style={cssVariables}
      onPointerMove={(event) => { cursorX.set(event.clientX); cursorY.set(event.clientY); }}
    >
      {!reduceMotion && <motion.div aria-hidden="true" className={styles.cursor} style={{ x: cursorSmoothX, y: cursorSmoothY }} />}

      <header className={styles.header}>
        <a href="#atelier-home" className={styles.brand} aria-label="Crimson Atelier home">
          <Asterisk aria-hidden="true" />
          <span>Crimson<br />Atelier</span>
        </a>
        <p className={styles.issue}>Independent developer<br />Selected works / 2026</p>
        <nav aria-label="Portfolio navigation">
          <a href="#atelier-services">Expertise</a>
          <a href="#atelier-work">Projects</a>
          <a href="#atelier-about">Profile</a>
          <a href="#atelier-contact">Contact</a>
        </nav>
        <span className={styles.availability}><i /> Available</span>
      </header>

      <main>
        <section id="atelier-home" className={styles.hero}>
          <div className={styles.coverType} aria-hidden="true">
            <span>PORT</span>
            <span>FOLIO</span>
          </div>

          <div className={styles.portraitStage} onPointerMove={movePortrait} onPointerLeave={() => { portraitInputX.set(0); portraitInputY.set(0); }}>
            <motion.div
              className={styles.portraitFrame}
              style={reduceMotion ? undefined : { x: portraitX, y: portraitY }}
            >
              <AtelierImage
                src={content.profile.profileImageUrl}
                fallback="/templates/crimson-atelier/portrait-v2.jpg"
                alt="Editorial portrait of the portfolio owner"
                className={styles.heroPortrait}
                eager
              />
              <span className={styles.imageCode}>FIG. 01 / PORTRAIT</span>
            </motion.div>
          </div>

          <div className={styles.heroIdentity}>
            <p>Hello, I&apos;m</p>
            <h1>{content.profile.name || "Your Name"}</h1>
            <div className={styles.heroHeadline}>{content.profile.headline || "Fullstack Developer"}</div>
          </div>

          <div className={styles.heroNote}>
            <span>Designing systems,<br />not decoration.</span>
            <p>{content.profile.bio}</p>
          </div>

          <div className={styles.heroRail} aria-hidden="true">CREATIVE ENGINEERING / PRODUCT THINKING / SYSTEM DESIGN</div>

          <div className={styles.statStrip}>
            {content.stats.slice(0, 3).map((stat, index) => (
              <div key={stat.id}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong><AnimatedNumber value={stat.value} /></strong>
                <p>{stat.label}</p>
              </div>
            ))}
            <a href="#atelier-services" aria-label="Explore portfolio"><ArrowDown /></a>
          </div>
        </section>

        <section id="atelier-services" className={styles.servicesSection}>
          <Reveal><SectionIntro number="01" label="What I do" title="Built with intent. Engineered for use." /></Reveal>
          <div className={styles.serviceList}>
            {content.expertise.slice(0, 5).map((item, index) => {
              const Icon = SERVICE_ICONS[item.icon] || Code2;
              return (
                <Reveal key={item.id} delay={index * 0.035}>
                  <article className={styles.serviceRow}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <Icon aria-hidden="true" />
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <ArrowUpRight aria-hidden="true" />
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className={styles.processSection}>
          <Reveal className={styles.processLead}>
            <span>02 / Process</span>
            <h2>One disciplined rhythm.<br /><em>Five decisive moves.</em></h2>
          </Reveal>
          <div className={styles.processGrid}>
            {PROCESS.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={index * 0.06}>
                  <article>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <Icon aria-hidden="true" />
                    <h3>{step.title}</h3>
                    <p>{step.copy}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section id="atelier-work" className={styles.workSection}>
          <Reveal><SectionIntro number="03" label="Selected work" title="Products, platforms, and useful systems." /></Reveal>
          <div className={styles.projectGrid}>
            {content.projects.slice(0, 4).map((project, index) => {
              const href = project.demoUrl || project.url || project.githubUrl;
              const inner = (
                <article className={styles.projectCard}>
                  <ProjectMedia src={project.imageUrl} index={index} title={project.title} />
                  <div className={styles.projectInfo}>
                    <span>{String(index + 1).padStart(2, "0")} / {project.category || "Digital Product"}</span>
                    <h3>{project.title || "Untitled Project"}</h3>
                    <p>{project.techStack.join(" · ")}</p>
                    <ArrowUpRight aria-hidden="true" />
                  </div>
                </article>
              );

              return (
                <Reveal key={project.id} className={styles.projectReveal} delay={(index % 2) * 0.08}>
                  {href ? <a href={href} target="_blank" rel="noreferrer" className={styles.projectLink}>{inner}</a> : inner}
                </Reveal>
              );
            })}
          </div>
        </section>

        <section id="atelier-about" className={styles.aboutSection}>
          <div className={styles.aboutPortrait}>
            <AtelierImage
              src={content.profile.profileImageUrl}
              fallback="/templates/crimson-atelier/portrait-v2.jpg"
              alt="Professional portrait of the portfolio owner"
              className={styles.aboutImage}
            />
            <span>BASED IN {content.profile.location || "INDONESIA"}</span>
          </div>
          <div className={styles.aboutCopy}>
            <Reveal>
              <p className={styles.aboutMeta}>04 / Profile</p>
              <h2>Engineering with <em>editorial precision.</em></h2>
              <p className={styles.aboutBio}>{content.profile.bio}</p>
            </Reveal>
            <div className={styles.principles}>
              {principles.map((item, index) => (
                <Reveal key={item.id} delay={index * 0.04}>
                  <article><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.description}</p></article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.toolsSection} aria-label="Tools and technologies">
          <div className={styles.toolsLabel}><span>05</span><p>Daily toolkit<br />Selected technologies</p></div>
          <div className={styles.toolGrid}>
            {content.skills.slice(0, 10).map((skill, index) => {
              const Icon = TOOL_ICONS[index] || Code2;
              return (
                <Reveal key={skill} delay={(index % 5) * 0.03}>
                  <div className={styles.toolItem}><span>{String(index + 1).padStart(2, "0")}</span><Icon aria-hidden="true" /><strong>{skill}</strong></div>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className={styles.quoteSection}>
          <Reveal>
            <span className={styles.quoteMark}>“</span>
            <blockquote>{content.profile.heroTitle || "Technical depth, business clarity, and delivery you can trust."}</blockquote>
            <div><span>Client perspective / Demo copy</span><strong>Crimson Atelier</strong></div>
          </Reveal>
        </section>

        <section id="atelier-contact" className={styles.contactSection}>
          <div className={styles.contactPoster}>
            <Reveal>
              <p>06 / Start a project</p>
              <h2>LET&apos;S<br /><span>TALK.</span></h2>
            </Reveal>
            <div className={styles.contactDetails}>
              <div>
                <Mail aria-hidden="true" /><span>Email</span>
                {content.profile.email ? <a href={`mailto:${content.profile.email}`}>{content.profile.email}</a> : <p>Add email</p>}
              </div>
              <div>
                <Linkedin aria-hidden="true" /><span>LinkedIn</span>
                {content.socials.linkedin ? <a href={content.socials.linkedin} target="_blank" rel="noreferrer">{externalLabel(content.socials.linkedin)}</a> : <p>Add LinkedIn</p>}
              </div>
              <div>
                <Github aria-hidden="true" /><span>GitHub</span>
                {content.socials.github ? <a href={content.socials.github} target="_blank" rel="noreferrer">{externalLabel(content.socials.github)}</a> : <p>Add GitHub</p>}
              </div>
              <div>
                <MapPin aria-hidden="true" /><span>Location</span><p>{content.profile.location || "Indonesia"}</p>
              </div>
            </div>
            <MagneticLink href={content.profile.email ? `mailto:${content.profile.email}` : "#atelier-home"}>Start a conversation <ArrowUpRight /></MagneticLink>
          </div>

          <div className={styles.contactStudio}>
            <p>Scan / Connect</p>
            <a href={qrValue} target={qrValue.startsWith("http") ? "_blank" : undefined} rel={qrValue.startsWith("http") ? "noreferrer" : undefined} className={styles.qrCard}>
              <QRCodeSVG value={qrValue} size={132} bgColor="#F5E6CF" fgColor="#080808" level="M" marginSize={1} title="Portfolio contact QR code" />
              <span>Open primary contact</span>
            </a>
            <div className={styles.deviceMockup} aria-hidden="true">
              <div className={styles.deviceScreen}>
                <span>CRIMSON / ATELIER</span>
                <b>BUILD<br />WHAT<br />MATTERS.</b>
                <i />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} {content.profile.name || "Portfolio"}</p>
        <p>Designed for useful impact</p>
        <a href="#atelier-home">Back to top ↑</a>
      </footer>
    </div>
  );
}
