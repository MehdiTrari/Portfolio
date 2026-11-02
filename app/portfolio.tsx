"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CheckIcon,
  CodeIcon,
  CopyIcon,
  EnvelopeClosedIcon,
  ExternalLinkIcon,
  GitHubLogoIcon,
  LinkedInLogoIcon,
  LockClosedIcon,
  MoonIcon,
  MobileIcon,
  PersonIcon,
  RocketIcon,
  SunIcon,
} from "@radix-ui/react-icons";
import { animate, motion, MotionConfig } from "motion/react";
import { content, type Locale } from "./content";
import { profile } from "./profile";
import ProjectPreview from "./project-preview";

type Theme = "light" | "dark";

const { email, githubUrl, linkedinUrl } = profile;

function YouTubeLogoIcon({ "aria-hidden": ariaHidden }: { "aria-hidden"?: boolean }) {
  return (
    <svg aria-hidden={ariaHidden} viewBox="0 0 24 24" focusable="false">
      <path
        fill="currentColor"
        d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z"
      />
    </svg>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

function ThemeToggle({ locale }: { locale: Locale }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    let initialTheme: Theme = prefersDark ? "dark" : "light";
    try {
      const storedTheme = window.localStorage.getItem("theme");
      if (storedTheme === "dark" || storedTheme === "light") initialTheme = storedTheme;
    } catch { /* The system preference works when browser storage is unavailable. */ }

    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
    setReady(true);
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    try { window.localStorage.setItem("theme", nextTheme); } catch { /* Theme remains usable. */ }
  }

  const isDark = ready && theme === "dark";

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={isDark ? content[locale].a11y.lightTheme : content[locale].a11y.darkTheme}
      onClick={toggleTheme}
    >
      {isDark ? <SunIcon aria-hidden /> : <MoonIcon aria-hidden />}
    </button>
  );
}

function ContactAction({ locale, kind }: { locale: Locale; kind: "email" | "phone" }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const labels = content[locale].a11y;
  const isPhone = kind === "phone";
  const value = isPhone ? profile.phone : email;
  const copyLabel = isPhone ? labels.copyPhone : labels.copyEmail;
  const copiedLabel = isPhone ? labels.phoneCopied : labels.emailCopied;

  useEffect(() => () => { if (resetTimer.current) clearTimeout(resetTimer.current); }, []);

  async function copyContact(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setCopyError(false);
      if (resetTimer.current) clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopyError(true);
    }
  }

  return (
    <div className={isPhone ? "mail-action phone-action" : "mail-action"}>
      <a
        className={isPhone ? "mail-link phone-link" : "mail-link"}
        href={isPhone ? `tel:${profile.phone}` : `mailto:${email}`}
        aria-label={isPhone ? `${labels.call} ${profile.phoneDisplay}` : undefined}
      >
        {isPhone ? <MobileIcon aria-hidden /> : <EnvelopeClosedIcon aria-hidden />}
        <span>{isPhone ? profile.phoneDisplay : email}</span>
      </a>
      <button className="copy-mail-button" type="button" onClick={copyContact} aria-label={copied ? copiedLabel : copyLabel}>
        {copied ? <CheckIcon aria-hidden /> : <CopyIcon aria-hidden />}
      </button>
      <span className="sr-only" role="status">{copyError ? (isPhone ? labels.copyPhoneError : labels.copyError) : copied ? copiedLabel : ""}</span>
    </div>
  );
}

function ContactLinks({ compact = false, locale }: { compact?: boolean; locale: Locale }) {
  return (
    <div className={compact ? "contact-links compact" : "contact-links"}>
      <ContactAction locale={locale} kind="email" />
      <ContactAction locale={locale} kind="phone" />
      <a className="icon-link" href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
        <GitHubLogoIcon aria-hidden />
      </a>
      <a className="icon-link" href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <LinkedInLogoIcon aria-hidden />
      </a>
    </div>
  );
}

function scrollToSection(event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) {
  event.preventDefault();

  const section = document.querySelector(sectionId);
  if (!section) {
    return;
  }

  const headerOffset = (document.querySelector(".site-header")?.getBoundingClientRect().height ?? 72) + 16;
  const sectionTop = section.getBoundingClientRect().top + window.scrollY;
  const startTop = window.scrollY;
  const targetTop = Math.max(sectionTop - headerOffset, 0);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, targetTop);
    return;
  }
  const distance = targetTop - startTop;
  const duration = Math.min(Math.max(Math.abs(distance) * 0.45, 520), 900);
  const startTime = performance.now();

  function easeOutCubic(progress: number) {
    return 1 - Math.pow(1 - progress, 3);
  }

  function animateScroll(currentTime: number) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    window.scrollTo(0, startTop + distance * easeOutCubic(progress));

    if (progress < 1) {
      window.requestAnimationFrame(animateScroll);
    }
  }

  window.requestAnimationFrame(animateScroll);
}

export default function Portfolio({ locale }: { locale: Locale }) {
  const t = content[locale];
  const { skillGroups, projects, values } = t;
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const projectsRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState(0);
  const scrollAnimation = useRef<ReturnType<typeof animate> | null>(null);
  const drag = useRef<{
    id: number; x: number; left: number; moved: boolean;
    lastLeft: number; lastTime: number; velocity: number;
  } | null>(null);
  const suppressClick = useRef(false);

  useEffect(() => () => { scrollAnimation.current?.stop(); }, []);

  function goToProject(index: number) {
    const container = projectsRef.current;
    if (!container) return;
    const cards = container.querySelectorAll<HTMLElement>(".project-card");
    const target = Math.max(0, Math.min(index, projects.length - 1));
    scrollAnimation.current?.stop();
    container.dataset.moving = "true";
    scrollAnimation.current = animate(container.scrollLeft, cards[target].offsetLeft - cards[0].offsetLeft, {
      duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.8,
      ease: [0.25, 0.1, 0.25, 1],
      onUpdate: (left) => { container.scrollLeft = left; },
      onComplete: () => { delete container.dataset.moving; },
    });
  }

  function startProjectDrag(event: React.PointerEvent<HTMLDivElement>) {
    suppressClick.current = false;
    if (event.pointerType === "touch") {
      scrollAnimation.current?.stop();
      delete event.currentTarget.dataset.moving;
    }
    if (event.pointerType !== "mouse" || event.button !== 0 ||
      (event.target as HTMLElement).closest("a, button")) return;
    const container = event.currentTarget;
    scrollAnimation.current?.stop();
    container.dataset.freeScroll = "true";
    delete container.dataset.moving;
    drag.current = {
      id: event.pointerId, x: event.clientX, left: container.scrollLeft, moved: false,
      lastLeft: container.scrollLeft, lastTime: performance.now(), velocity: 0,
    };
    container.setPointerCapture(event.pointerId);
    container.dataset.dragging = "true";
    event.preventDefault();
  }

  function moveProjectDrag(event: React.PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    const distance = event.clientX - gesture.x;
    if (Math.abs(distance) > 5) gesture.moved = true;
    event.currentTarget.scrollLeft = gesture.left - distance;
    const now = performance.now();
    const elapsed = now - gesture.lastTime;
    if (elapsed > 0) {
      const velocity = (event.currentTarget.scrollLeft - gesture.lastLeft) * 1000 / elapsed;
      gesture.velocity = elapsed > 100 ? velocity : gesture.velocity * 0.35 + velocity * 0.65;
    }
    gesture.lastLeft = event.currentTarget.scrollLeft;
    gesture.lastTime = now;
  }

  function endProjectDrag(event: React.PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    drag.current = null;
    const container = event.currentTarget;
    suppressClick.current = gesture.moved;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const velocity = performance.now() - gesture.lastTime > 100 || event.type !== "pointerup"
      ? 0 : Math.max(-2200, Math.min(2200, gesture.velocity));
    // Keep mouse scrolling free: restoring CSS snapping here would undo the inertial stop.
    if (gesture.moved && !reducedMotion && Math.abs(velocity) > 10) {
      container.dataset.moving = "true";
      scrollAnimation.current = animate(container.scrollLeft, container.scrollLeft + velocity * 0.24, {
        type: "inertia",
        velocity,
        power: 0.24,
        timeConstant: 420,
        restDelta: 0.5,
        modifyTarget: (target) => Math.max(0, Math.min(container.scrollWidth - container.clientWidth, target)),
        onUpdate: (left) => { container.scrollLeft = left; },
        onComplete: () => { delete container.dataset.moving; },
      });
    }
    delete container.dataset.dragging;
    if (container.hasPointerCapture(event.pointerId)) container.releasePointerCapture(event.pointerId);
  }

  function syncActiveProject() {
    const container = projectsRef.current;
    if (!container) return;
    const cards = Array.from(container.querySelectorAll<HTMLElement>(".project-card"));
    const nearest = cards.reduce((best, card, index) =>
      Math.abs(card.offsetLeft - cards[0].offsetLeft - container.scrollLeft) <
      Math.abs(cards[best].offsetLeft - cards[0].offsetLeft - container.scrollLeft) ? index : best, 0);
    setActiveProject(nearest);
  }

  function scrollProjects(direction: "previous" | "next") {
    goToProject(activeProject + (direction === "next" ? 1 : -1));
  }

  useEffect(() => {
    let lastScrollY = window.scrollY;

    function handleScroll() {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;

      if (currentScrollY < 24 || delta < 0) {
        setIsHeaderVisible(true);
      } else if (delta > 6) {
        setIsHeaderVisible(false);
      }

      lastScrollY = currentScrollY;
    }

    function handleWheel(event: WheelEvent) {
      if (event.deltaY < 0) {
        setIsHeaderVisible(true);
      } else if (event.deltaY > 0 && window.scrollY > 80) {
        setIsHeaderVisible(false);
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main>
        <header className={isHeaderVisible ? "site-header" : "site-header is-hidden"}>
          <a className="brand" href="#top" aria-label={t.a11y.top}>
            <span>{profile.name}</span>
          </a>
          <nav aria-label={t.a11y.navigation}>
            <a href="#profil" onClick={(event) => scrollToSection(event, "#profil")}>
              {t.nav.profile}
            </a>
            <a href="#competences" onClick={(event) => scrollToSection(event, "#competences")}>
              {t.nav.skills}
            </a>
            <a href="#projets" onClick={(event) => scrollToSection(event, "#projets")}>
              {t.nav.projects}
            </a>
            <a href="#contact" onClick={(event) => scrollToSection(event, "#contact")}>
              {t.nav.contact}
            </a>
          </nav>
          <div className="header-actions">
            <ContactLinks compact locale={locale} />
            <a
              className="language-toggle"
              href={locale === "fr" ? "/en" : "/"}
              hrefLang={locale === "fr" ? "en" : "fr"}
              lang={locale === "fr" ? "en" : "fr"}
              aria-label={locale === "fr" ? "View this site in English" : "Voir le site en français"}
            >
              {locale === "fr" ? "EN" : "FR"}
            </a>
            <ThemeToggle locale={locale} />
          </div>
        </header>

        <section id="top" className="hero">
          <motion.div
            className="hero-copy"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.34, ease: "easeOut" }}
          >
            <p className="eyebrow">
              {t.hero.role}
            </p>
            <h1>{t.hero.title}</h1>
            <p className="hero-text">
              {t.hero.intro}
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projets">
                {t.hero.projects} <ArrowRightIcon aria-hidden />
              </a>
              <a className="button ghost" href={`mailto:${email}`}>
                {t.hero.contact}
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.96, rotate: -1 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.42, delay: 0.08, ease: "easeOut" }}
            aria-label={t.a11y.visual}
          >
            <div className="visual-topline">
              <span />
              <span />
              <span />
            </div>
            <div className="profile-panel">
              <div className="portrait-wrap">
                <Image
                  src="/images/photo-mehdi.jpg"
                  alt={t.a11y.portrait}
                  className="portrait"
                  fill
                  priority
                  sizes="(max-width: 900px) 140px, (max-width: 1180px) 42vw, 36vw"
                />
              </div>
              <div className="profile-summary">
                <div className="profile-identity">
                  <p className="profile-status">
                    <PersonIcon aria-hidden /> {t.hero.status}
                  </p>
                  <strong>{profile.name}</strong>
                  <span className="profile-details">{t.hero.age} · {t.hero.location}</span>
                </div>
                <p className="profile-description">{t.hero.summary}</p>
                <div className="hero-facts">
                  <div>
                    <CodeIcon aria-hidden />
                    <span>Symfony</span>
                    <small>{t.hero.mainStack}</small>
                  </div>
                  <div>
                    <RocketIcon aria-hidden />
                    <span>{t.hero.experience}</span>
                    <small>{t.hero.experienceDetail}</small>
                  </div>
                  <div>
                    <LockClosedIcon aria-hidden />
                    <span>AppSec</span>
                    <small>{t.hero.degree}</small>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <motion.section
          id="profil"
          className="section split"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.28, ease: "easeOut" }}
        >
          <div>
            <p className="section-kicker">{t.nav.profile}</p>
            <h2>{t.about.title}</h2>
          </div>
          <div className="profile-copy">
            {t.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </motion.section>

        <section id="competences" className="section">
          <div className="section-heading">
            <p className="section-kicker">{t.nav.skills}</p>
            <h2>{t.skillsTitle}</h2>
          </div>
          <div className="skill-grid grouped">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              return (
                <motion.article
                  className="skill-card"
                  key={group.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.22, delay: index * 0.025 }}
                >
                  <div className="skill-card-title">
                    <Icon aria-hidden />
                    <h3>{group.title}</h3>
                  </div>
                  <div className="skill-list">
                    {group.items.map((item) => (
                      <span className="skill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="section cyber-band">
          <motion.div
            className="cyber-layout"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <div>
              <p className="section-kicker">{t.cyber.kicker}</p>
              <h2>{t.cyber.title}</h2>
            </div>
            <div className="cyber-copy">
              {t.cyber.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <div className="cyber-topics" aria-label={t.a11y.topics}>
                {t.cyber.topics.map((topic) => (
                  <span key={topic}>{topic}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        <section id="projets" className="section">
          <div className="section-heading inline">
            <div>
              <p className="section-kicker">{t.projectsKicker}</p>
              <h2>{t.projectsTitle}</h2>
            </div>
            <div className="project-heading-actions">
              <div className="carousel-controls" aria-label={t.a11y.projectNavigation}>
                <button type="button" disabled={activeProject === 0} title={t.a11y.previous} onClick={() => scrollProjects("previous")} aria-label={t.a11y.previous}>
                  <ChevronLeftIcon aria-hidden />
                </button>
                <button type="button" disabled={activeProject === projects.length - 1} title={t.a11y.next} onClick={() => scrollProjects("next")} aria-label={t.a11y.next}>
                  <ChevronRightIcon aria-hidden />
                </button>
              </div>
              <a className="text-link" href={githubUrl} target="_blank" rel="noreferrer">
                GitHub <ExternalLinkIcon aria-hidden />
              </a>
            </div>
          </div>
          <div
            className="project-grid"
            ref={projectsRef}
            onScroll={syncActiveProject}
            onPointerDown={startProjectDrag}
            onPointerMove={moveProjectDrag}
            onPointerUp={endProjectDrag}
            onPointerCancel={endProjectDrag}
            onLostPointerCapture={endProjectDrag}
            onWheel={() => {
              scrollAnimation.current?.stop();
              if (projectsRef.current) delete projectsRef.current.dataset.moving;
            }}
            onClickCapture={(event) => {
              if (suppressClick.current) {
                event.preventDefault();
                event.stopPropagation();
                suppressClick.current = false;
              }
            }}
            role="region"
            aria-roledescription={t.a11y.carousel}
            aria-label={t.nav.projects}
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                scrollProjects(event.key === "ArrowRight" ? "next" : "previous");
              }
            }}
          >
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <article
                  className="project-card"
                  data-active={index === activeProject}
                  data-project={index}
                  key={project.title}
                  aria-label={`${index + 1} ${t.a11y.of} ${projects.length} : ${project.title}`}
                  onFocusCapture={() => goToProject(index)}
                >
                  <ProjectPreview images={project.images} title={project.title} locale={locale} />
                  <div className="project-topline">
                    <div className="project-icon">
                      <Icon aria-hidden />
                    </div>
                    <span className="project-number" aria-hidden>{String(index + 1).padStart(2, "0")}</span>
                    <div className="project-links">
                      {project.links.map((link) => (
                        <a
                          href={link.href}
                          key={link.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${
                            link.type === "repo"
                              ? t.a11y.repo
                              : link.type === "video"
                                ? t.a11y.video
                                : t.a11y.site
                          } ${project.title}`}
                        >
                          {link.type === "repo" ? (
                            <GitHubLogoIcon aria-hidden />
                          ) : link.type === "video" ? (
                            <YouTubeLogoIcon aria-hidden />
                          ) : (
                            <ExternalLinkIcon aria-hidden />
                          )}
                        </a>
                      ))}
                    </div>
                  </div>
                  <p>{project.type}</p>
                  <h3>{project.title}</h3>
                  <span>{project.text}</span>
                  <div className="stack-list">
                    {project.stack.map((item) => (
                      <small key={item}>{item}</small>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
          <div className="carousel-footer">
            <span className="carousel-count" aria-live="polite" aria-atomic="true">
              <strong>{String(activeProject + 1).padStart(2, "0")}</strong>
              <span aria-hidden> / </span>{String(projects.length).padStart(2, "0")}
            </span>
            <div className="carousel-pagination" aria-label={t.a11y.chooseProject}>
              {projects.map((project, index) => (
                <button
                  key={project.title}
                  type="button"
                  aria-label={project.title}
                  title={project.title}
                  aria-current={index === activeProject ? "true" : undefined}
                  onClick={() => goToProject(index)}
                ><span /></button>
              ))}
            </div>
            <span className="carousel-caption" aria-hidden>{projects[activeProject].type}</span>
          </div>
        </section>

        <section className="section value-band">
          <div className="section-heading">
            <p className="section-kicker">{t.valuesKicker}</p>
            <h2>{t.valuesTitle}</h2>
          </div>
          <div className="value-grid">
            {values.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <div>
            <p className="section-kicker">{t.nav.contact}</p>
            <h2>{t.contactTitle}</h2>
            <p className="contact-description">{t.contactDescription}</p>
          </div>
          <ContactLinks locale={locale} />
        </section>
      </main>
    </MotionConfig>
  );
}
