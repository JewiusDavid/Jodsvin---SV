import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Mail, Linkedin, Phone, MapPin, X, Award, Sparkles } from "lucide-react";

import aiHead from "@/assets/ai-head.png";
import projDigits from "@/assets/project-digits.jpg";
import projMovies from "@/assets/project-movies.jpg";
import projNews from "@/assets/project-news.jpg";

export const Route = createFileRoute("/")({
  component: PortfolioPage,
  head: () => ({
    meta: [
      { title: "Jodsvin S V — AI & ML Portfolio" },
      { name: "description", content: "AI/ML projects, certificates and contact for Jodsvin S V, B.E. CSE (AI & ML) student at Jeppiaar Engineering College, Chennai." },
    ],
  }),
});

type Project = {
  title: string;
  short: string;
  long: string;
  stack: string[];
  image: string;
};

const projects: Project[] = [
  {
    title: "Handwritten Digit Recognition",
    short: "Convolutional neural network classifying MNIST digits.",
    long: "Built a convolutional neural network to classify handwritten digits from the MNIST dataset. Covered end-to-end pipeline: data preprocessing, model architecture, training with backpropagation, and accuracy evaluation on the test split.",
    stack: ["Python", "TensorFlow/Keras", "CNN"],
    image: projDigits,
  },
  {
    title: "Movie Recommendation System",
    short: "Collaborative-filtering recommender on public ratings.",
    long: "Developed a collaborative-filtering based recommender that suggests movies to users using cosine similarity scoring on a public ratings dataset. Handled sparse user-item matrices and evaluated top-N recommendation quality.",
    stack: ["Python", "Pandas", "Scikit-learn"],
    image: projMovies,
  },
  {
    title: "Fake News Detection",
    short: "NLP pipeline classifying articles as real or fake.",
    long: "Created an NLP pipeline that classifies news articles as real or fake using TF-IDF text vectorisation and a supervised logistic regression classifier. Included text cleaning, tokenisation and cross-validated accuracy reporting.",
    stack: ["Python", "NLTK", "Logistic Regression"],
    image: projNews,
  },
];

const certificates = [
  { title: "Introduction to C", body: "Foundations of procedural programming, memory model, pointers and structured code." },
  { title: "OOPS in C++", body: "Object-oriented design: classes, inheritance, polymorphism, encapsulation and abstraction." },
  { title: "Public Speaking", body: "Structured communication, stage presence and audience engagement." },
  { title: "Leadership", body: "Team coordination, decision-making and initiative in academic settings." },
];

/* ---------- Custom cursor ---------- */
function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let rx = 0, ry = 0, mx = 0, my = 0;
    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${mx - 3}px, ${my - 3}px)`;
    };
    const tick = () => {
      rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
      if (ring.current) ring.current.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
      raf = requestAnimationFrame(tick);
    };
    let raf = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-9 w-9 rounded-full border border-primary/70 mix-blend-screen md:block" style={{ boxShadow: "0 0 20px oklch(0.85 0.28 145 / 0.7)" }} />
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-1.5 w-1.5 rounded-full bg-primary md:block" />
    </>
  );
}

/* ---------- Quantum particle field ---------- */
function ParticleField() {
  const cubes = Array.from({ length: 40 });
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-60" />
      {cubes.map((_, i) => {
        const size = 4 + Math.random() * 10;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const delay = Math.random() * 6;
        const dur = 6 + Math.random() * 8;
        return (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              background: "oklch(0.85 0.28 145 / 0.7)",
              boxShadow: "0 0 12px oklch(0.85 0.28 145 / 0.9)",
              transform: "rotate(45deg)",
              animation: `float-slow ${dur}s ease-in-out ${delay}s infinite, pulse-glow ${dur * 0.7}s ease-in-out ${delay}s infinite`,
            }}
          />
        );
      })}
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 0%, oklch(0.85 0.28 145 / 0.12), transparent 60%)" }} />
    </div>
  );
}

/* ---------- Reveal on scroll ---------- */
function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useReveal<HTMLDivElement>();
  return <div ref={ref} className={`quantum-reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

/* ---------- AI Head (toggles on scroll) ---------- */
function AiHead() {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const onScroll = () => setOn((Math.floor(window.scrollY / 400) % 2) === 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]">
      <div
        className="absolute inset-0 rounded-full transition-opacity duration-700"
        style={{
          background: "radial-gradient(circle at 50% 45%, oklch(0.85 0.28 145 / 0.35), transparent 60%)",
          opacity: on ? 1 : 0.15,
        }}
      />
      <img
        src={aiHead}
        alt="Holographic AI head"
        width={1024}
        height={1024}
        className="relative h-full w-full object-contain transition-all duration-700"
        style={{
          opacity: on ? 1 : 0.25,
          filter: on
            ? "hue-rotate(0deg) drop-shadow(0 0 40px oklch(0.85 0.28 145 / 0.8))"
            : "hue-rotate(0deg) grayscale(1) brightness(0.5)",
          mixBlendMode: "screen",
          animation: on ? "flicker 6s infinite" : "none",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 top-1/2 h-px"
        style={{ background: "linear-gradient(90deg, transparent, oklch(0.85 0.28 145 / 0.9), transparent)", boxShadow: "0 0 20px oklch(0.85 0.28 145)" }}
      />
      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.3em] text-primary/80" style={{ fontFamily: "var(--font-mono)" }}>
        NEURAL CORE {on ? "// ONLINE" : "// STANDBY"}
      </span>
    </div>
  );
}

/* ---------- Flip card ---------- */
function FlipCard({
  image, title, subtitle, tag, onOpen,
}: { image?: string; title: string; subtitle: string; tag?: string; onOpen: () => void }) {
  return (
    <button onClick={onOpen} className="flip-card group relative block h-72 w-full text-left">
      <div className="flip-inner relative h-full w-full">
        {/* Front */}
        <div className="flip-face absolute inset-0 overflow-hidden rounded-xl border border-primary/30 bg-card card-glow">
          {image ? (
            <img src={image} alt={title} loading="lazy" width={1024} height={1024} className="absolute inset-0 h-full w-full object-cover opacity-70" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_center,oklch(0.85_0.28_145/.25),transparent_70%)]">
              <Award className="h-16 w-16 text-primary/80" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4">
            {tag && <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-secondary">{tag}</span>}
            <h3 className="mt-1 text-lg font-bold text-cream">{title}</h3>
            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{subtitle}</p>
          </div>
        </div>
        {/* Back */}
        <div className="flip-face flip-back absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-primary/60 bg-card p-6 text-center card-glow">
          <Sparkles className="h-8 w-8 text-primary" />
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.3em] text-primary/80">Click to expand</p>
          <h3 className="mt-3 text-lg font-bold text-cream">{title}</h3>
          <p className="mt-2 text-xs text-muted-foreground">{subtitle}</p>
        </div>
      </div>
    </button>
  );
}

/* ---------- Modal ---------- */
function Modal({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-background/85 backdrop-blur-md" onClick={onClose} />
      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-auto rounded-2xl border border-primary/50 bg-card p-6 shadow-2xl card-glow animate-in fade-in zoom-in-95 duration-300">
        <button onClick={onClose} className="absolute right-4 top-4 rounded-full border border-border p-2 text-muted-foreground hover:text-primary" aria-label="Close">
          <X className="h-4 w-4" />
        </button>
        {children}
      </div>
    </div>
  );
}

/* ---------- Page ---------- */
function PortfolioPage() {
  const [project, setProject] = useState<Project | null>(null);
  const [cert, setCert] = useState<typeof certificates[number] | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background bg-scanline text-foreground">
      <Cursor />
      <ParticleField />

      {/* NAV */}
      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="#top" className="font-display text-xl font-black tracking-tight text-cream">
          Jodsvin<span className="text-primary">.</span>
        </a>
        <nav className="hidden gap-8 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground md:flex">
          <a href="#about" className="hover:text-primary">About</a>
          <a href="#projects" className="hover:text-primary">Projects</a>
          <a href="#certs" className="hover:text-primary">Certificates</a>
          <a href="#contact" className="hover:text-primary">Contact</a>
        </nav>
        <button onClick={() => setContactOpen(true)} className="rounded-full border border-primary/60 bg-primary/10 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.25em] text-primary hover:bg-primary/20">
          Connect
        </button>
      </header>

      {/* HERO / ABOUT */}
      <section id="top" className="relative z-10 mx-auto grid max-w-6xl gap-10 px-6 pt-8 pb-24 md:grid-cols-2 md:items-center md:pt-16">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.4em] text-secondary">B.E. CSE · AI & ML</p>
          <h1 className="mt-4 font-display text-5xl font-black leading-[1.05] text-cream md:text-7xl">
            Jodsvin<br/><span className="text-primary text-glow">S V</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
            Motivated Computer Science undergraduate specialising in Artificial Intelligence and Machine Learning at Jeppiaar Engineering College, Chennai. Strong foundation in C and OOP with C++, combined with hands-on exposure to ML projects. A confident public speaker and emerging leader.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-full bg-primary px-6 py-3 font-mono text-xs uppercase tracking-[0.25em] text-primary-foreground hover:opacity-90">
              View Projects
            </a>
            <button onClick={() => setContactOpen(true)} className="rounded-full border border-secondary/60 px-6 py-3 font-mono text-xs uppercase tracking-[0.25em] text-secondary hover:bg-secondary/10">
              Get in touch
            </button>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <AiHead />
        </Reveal>
      </section>

      {/* ABOUT DETAILS */}
      <section id="about" className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        <Reveal>
          <div className="mb-10 flex items-baseline gap-4">
            <span className="font-mono text-xs text-secondary">01</span>
            <h2 className="font-display text-4xl font-bold text-cream md:text-5xl">Profile</h2>
            <div className="ml-4 h-px flex-1 bg-gradient-to-r from-primary/60 to-transparent" />
          </div>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { k: "Education", v: "B.E. Computer Science & Engineering (AI & ML) — Jeppiaar Engineering College, Chennai." },
            { k: "Technical", v: "Introduction to C · OOPS in C++ · Python · ML foundations." },
            { k: "Soft Skills", v: "Public Speaking · Leadership · Analytical thinking." },
          ].map((c, i) => (
            <Reveal key={c.k} delay={i * 100}>
              <div className="h-full rounded-xl border border-border bg-card/60 p-6 backdrop-blur card-glow">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-secondary">{c.k}</p>
                <p className="mt-3 text-sm leading-relaxed text-cream/90">{c.v}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        <Reveal>
          <div className="mb-10 flex items-baseline gap-4">
            <span className="font-mono text-xs text-secondary">02</span>
            <h2 className="font-display text-4xl font-bold text-cream md:text-5xl">Projects</h2>
            <div className="ml-4 h-px flex-1 bg-gradient-to-r from-primary/60 to-transparent" />
          </div>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <FlipCard image={p.image} title={p.title} subtitle={p.short} tag={p.stack[0]} onOpen={() => setProject(p)} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* CERTIFICATES */}
      <section id="certs" className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        <Reveal>
          <div className="mb-10 flex items-baseline gap-4">
            <span className="font-mono text-xs text-secondary">03</span>
            <h2 className="font-display text-4xl font-bold text-cream md:text-5xl">Certificates</h2>
            <div className="ml-4 h-px flex-1 bg-gradient-to-r from-primary/60 to-transparent" />
          </div>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((c, i) => (
            <Reveal key={c.title} delay={i * 100}>
              <FlipCard title={c.title} subtitle={c.body} tag="Certificate" onOpen={() => setCert(c)} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        <Reveal>
          <div className="mb-10 flex items-baseline gap-4">
            <span className="font-mono text-xs text-secondary">04</span>
            <h2 className="font-display text-4xl font-bold text-cream md:text-5xl">Contact</h2>
            <div className="ml-4 h-px flex-1 bg-gradient-to-r from-primary/60 to-transparent" />
          </div>
        </Reveal>
        <Reveal>
          <div className="rounded-2xl border border-primary/40 bg-card/70 p-8 backdrop-blur card-glow md:p-12">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-secondary">Let's build with AI</p>
            <h3 className="mt-3 font-display text-3xl font-bold text-cream md:text-4xl">
              Open to internships & collaboration.
            </h3>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <ContactRow icon={<Mail className="h-4 w-4" />} label="Email" value="jodsvin0@gmail.com" href="mailto:jodsvin0@gmail.com" />
              <ContactRow icon={<Linkedin className="h-4 w-4" />} label="LinkedIn" value="Jodsvin S V" href="https://www.linkedin.com/in/jodsvin-s-v" />
              <ContactRow icon={<Phone className="h-4 w-4" />} label="Phone" value="+91 74183 70265" href="tel:+917418370265" />
              <ContactRow icon={<MapPin className="h-4 w-4" />} label="Location" value="Chennai, India" />
            </div>
            <button onClick={() => setContactOpen(true)} className="mt-8 rounded-full bg-primary px-6 py-3 font-mono text-xs uppercase tracking-[0.25em] text-primary-foreground hover:opacity-90">
              Open contact panel
            </button>
          </div>
        </Reveal>
      </section>

      <footer className="relative z-10 mx-auto max-w-6xl border-t border-border/60 px-6 py-8 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        © {new Date().getFullYear()} Jodsvin S V · Neural systems online
      </footer>

      {/* PROJECT MODAL */}
      <Modal open={!!project} onClose={() => setProject(null)}>
        {project && (
          <div>
            <img src={project.image} alt={project.title} width={1024} height={1024} className="mb-6 h-56 w-full rounded-lg object-cover" />
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-secondary">Project</p>
            <h3 className="mt-2 font-display text-3xl font-bold text-cream">{project.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.long}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-primary">{s}</span>
              ))}
            </div>
          </div>
        )}
      </Modal>

      {/* CERT MODAL */}
      <Modal open={!!cert} onClose={() => setCert(null)}>
        {cert && (
          <div>
            <div className="mb-4 flex h-40 items-center justify-center rounded-lg border border-secondary/40 bg-[radial-gradient(circle_at_center,oklch(0.85_0.28_145/.2),transparent_70%)]">
              <Award className="h-16 w-16 text-secondary" />
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-secondary">Certificate</p>
            <h3 className="mt-2 font-display text-3xl font-bold text-cream">{cert.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{cert.body}</p>
          </div>
        )}
      </Modal>

      {/* CONTACT MODAL */}
      <Modal open={contactOpen} onClose={() => setContactOpen(false)}>
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-secondary">Connect</p>
        <h3 className="mt-2 font-display text-3xl font-bold text-cream">Reach out</h3>
        <p className="mt-2 text-sm text-muted-foreground">Pick a channel — I usually reply within a day.</p>
        <div className="mt-6 grid gap-3">
          <a href="mailto:jodsvin0@gmail.com" className="flex items-center gap-4 rounded-xl border border-primary/40 bg-primary/10 p-4 transition hover:bg-primary/20">
            <Mail className="h-5 w-5 text-primary" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-secondary">Gmail</p>
              <p className="text-sm text-cream">jodsvin0@gmail.com</p>
            </div>
          </a>
          <a href="https://www.linkedin.com/in/jodsvin-s-v" target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-xl border border-primary/40 bg-primary/10 p-4 transition hover:bg-primary/20">
            <Linkedin className="h-5 w-5 text-primary" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-secondary">LinkedIn</p>
              <p className="text-sm text-cream">Jodsvin S V</p>
            </div>
          </a>
          <a href="tel:+917418370265" className="flex items-center gap-4 rounded-xl border border-secondary/40 bg-secondary/10 p-4 transition hover:bg-secondary/20">
            <Phone className="h-5 w-5 text-secondary" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-secondary">Phone</p>
              <p className="text-sm text-cream">+91 74183 70265</p>
            </div>
          </a>
        </div>
      </Modal>
    </div>
  );
}

function ContactRow({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  const inner = (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-background/40 p-4 transition hover:border-primary/60">
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-primary">{icon}</span>
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-secondary">{label}</p>
        <p className="text-sm text-cream">{value}</p>
      </div>
    </div>
  );
  return href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{inner}</a> : inner;
}
