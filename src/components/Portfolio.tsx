"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  HeroPeriod,
  Reveal,
  RevealText,
  ScrambleWord,
  ScrollProgress,
} from "@/components/motion";
import {
  capabilities,
  jobs,
  marquee,
  profile,
  projectFilters,
  projects,
  skills,
  stats,
} from "@/data/profile";
import { asset } from "@/lib/asset";

type Section = "about" | "work" | "projects" | "skills";

export default function Portfolio() {
  const aboutRef = useRef<HTMLElement>(null);
  const workRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const skillsRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showScroll, setShowScroll] = useState(false);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState<Section | "top">("top");
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("all");
  const [detailsFor, setDetailsFor] = useState<string | null>(null);

  const handleReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    handleReady();
  }, [handleReady]);

  useEffect(() => {
    const onScroll = () => setShowScroll(window.pageYOffset > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const sections: Array<[Section, HTMLElement | null]> = [
        ["about", aboutRef.current],
        ["work", workRef.current],
        ["projects", projectsRef.current],
        ["skills", skillsRef.current],
      ];
      const marker = window.scrollY + 120;
      let current: Section | "top" = "top";
      for (const [name, node] of sections) {
        if (node && node.offsetTop <= marker) current = name;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ready]);

  const visibleProjects = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((project) =>
      project.category.some((item) =>
        item.toLowerCase().includes(filter.toLowerCase()),
      ),
    );
  }, [filter]);

  const scrollTo = (section: Section) => {
    setMenuOpen(false);
    const map = {
      about: aboutRef,
      work: workRef,
      projects: projectsRef,
      skills: skillsRef,
    };
    const top = (map[section].current?.offsetTop ?? 0) - 84;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div className={ready ? "site ready" : "site"}>
      <header className="header">
        <button
          className="brand"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <span className="brand_seal" aria-hidden="true">
            印
          </span>
          YT<span>.</span>
        </button>
        <nav className="nav" aria-label="Primary">
          <button
            className={active === "about" ? "active" : ""}
            onClick={() => scrollTo("about")}
          >
            <em>关于</em>
            About
          </button>
          <button
            className={active === "work" ? "active" : ""}
            onClick={() => scrollTo("work")}
          >
            <em>经历</em>
            Experience
          </button>
          <button
            className={active === "projects" ? "active" : ""}
            onClick={() => scrollTo("projects")}
          >
            <em>项目</em>
            Projects
          </button>
          <button
            className={active === "skills" ? "active" : ""}
            onClick={() => scrollTo("skills")}
          >
            <em>技能</em>
            Skills
          </button>
        </nav>
        <button
          className={menuOpen ? "menu_btn open" : "menu_btn"}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <ScrollProgress />
      </header>

      <div className={menuOpen ? "mobile_nav open" : "mobile_nav"}>
        <button onClick={() => scrollTo("about")}>关于 · About</button>
        <button onClick={() => scrollTo("work")}>经历 · Experience</button>
        <button onClick={() => scrollTo("projects")}>项目 · Projects</button>
        <button onClick={() => scrollTo("skills")}>技能 · Skills</button>
        <a href={profile.workWithMe} target="_blank" rel="noreferrer">
          Work with me
        </a>
      </div>

      <section className="hero">
        <div className="hero_skyline" aria-hidden="true">
          <img src={asset("/cn-skyline.jpg")} alt="" />
        </div>
        <div className="hero_copy">
          <p className="eyebrow">
            <span className="eyebrow_cn">中国 · 科技</span>
            {profile.firstname} {profile.lastname}
            <span>{profile.role}</span>
          </p>
          <h1>
            <RevealText text={profile.headlineLead} delay={0.1} />
            <span className="hero_line2">
              <RevealText text="that" delay={0.35} />
              {" "}
              <ScrambleWord words={[...profile.headlineWords]} delay={0.35} hold={4200} />
              <HeroPeriod />
            </span>
          </h1>
          <Reveal as="p" className="hero_summary" delay={600}>
            {profile.summary}
          </Reveal>
          <dl className="hero_meta">
            <div>
              <dt>Currently</dt>
              <dd>{profile.role}</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>{profile.focus}</dd>
            </div>
            <div>
              <dt>Projects</dt>
              <dd>150+ shipped</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{profile.availability}</dd>
            </div>
          </dl>
        </div>
        <Reveal className="hero_portrait" delay={1200}>
          <span className="hud hud_tl" />
          <span className="hud hud_tr" />
          <span className="hud hud_bl" />
          <span className="hud hud_br" />
          <img src={asset("/profilePic.png?v=source2")} alt="Chinese professional team standing in front of the Chinese flag" />
          <p>{profile.firstname} {profile.lastname}</p>
        </Reveal>
      </section>

      <section className="city_band" aria-label="Modern Chinese technology architecture">
        <img src={asset("/cn-campus.jpg")} alt="Modern Chinese technology campus with lattice screens and glass towers" />
        <div className="city_band_copy">
          <p className="kicker">现代建筑 · 科技园区</p>
          <h2>Built for the next skyline.</h2>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee_track">
          {[...marquee, ...marquee].map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </div>

      <section className="stats">
        {stats.map((item, index) => (
          <Reveal className="stat" delay={index * 80} key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </Reveal>
        ))}
      </section>

      <section className="section" id="about" ref={aboutRef}>
        <Reveal className="section_head">
          <p className="kicker">01 / 关于 · About</p>
          <h2>Production software, end to end.</h2>
        </Reveal>
        <div className="about_grid">
          <Reveal as="p" delay={80}>
            {profile.about}
          </Reveal>
          <Reveal className="about_panel" delay={140}>
            <p className="kicker">可承接 · Available for</p>
            <ul>
              <li>AI product development</li>
              <li>Full-stack web platforms</li>
              <li>Mobile applications</li>
              <li>Cloud and DevOps delivery</li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section_alt">
        <Reveal className="section_head">
          <p className="kicker">02 / 能力 · Capabilities</p>
          <h2>What I deliver for clients.</h2>
        </Reveal>
        <div className="capability_grid">
          {capabilities.map((item, index) => (
            <Reveal as="article" className="capability" delay={index * 70} key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" id="work" ref={workRef}>
        <Reveal className="section_head">
          <p className="kicker">03 / 经历 · Experience</p>
          <h2>Roles across product teams.</h2>
        </Reveal>
        <ol className="timeline">
          {jobs.map((job, index) => (
            <Reveal as="li" className="timeline_item" delay={index * 60} key={job.company}>
              <p className="timeline_date">
                {job.from} — {job.to}
              </p>
              <div>
                <h3>{job.role}</h3>
                <p className="timeline_company">{job.company}</p>
                <p className="timeline_text">{job.designation}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="section section_alt" id="projects" ref={projectsRef}>
        <Reveal className="section_head">
          <p className="kicker">04 / 项目 · Projects</p>
          <h2>Selected work.</h2>
        </Reveal>
        <div className="filters">
          {projectFilters.map((item) => (
            <button
              key={item}
              className={filter === item ? "filter active" : "filter"}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="project_grid">
          {visibleProjects.map((project, index) => (
            <Reveal as="article" className="project" delay={index * 70} key={project.title}>
              <div className="project_media">
                <img src={asset(project.image)} alt={project.title} />
              </div>
              <div className="project_body">
                <p className="project_index">{String(index + 1).padStart(2, "0")}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.techStack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="project_links">
                  {project.demoLink ? (
                    <a href={asset(project.demoLink)} target="_blank" rel="noreferrer">
                      Live product
                    </a>
                  ) : null}
                  <button
                    type="button"
                    className="project_details_btn"
                    aria-expanded={detailsFor === project.title}
                    onClick={() =>
                      setDetailsFor((current) =>
                        current === project.title ? null : project.title,
                      )
                    }
                  >
                    Details
                  </button>
                </div>
                {detailsFor === project.title ? (
                  <div className="project_languages">
                    {project.techStack.length ? (
                      <>
                        <p className="kicker">Stack</p>
                        <div className="tags">
                          {project.techStack.map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </div>
                      </>
                    ) : (
                      <p>No language data is stored for this project.</p>
                    )}
                  </div>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" id="skills" ref={skillsRef}>
        <Reveal className="section_head">
          <p className="kicker">05 / 技能 · Skills</p>
          <h2>Tools used in production.</h2>
        </Reveal>
        <div className="skill_groups">
          {skills.map((group, groupIndex) => (
            <Reveal className="skill_group" delay={groupIndex * 80} key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill_row">
                {group.skills.map((item) => (
                  <div className="skill" key={item.skill}>
                    <img src={asset(item.image)} alt="" />
                    <span>{item.skill}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div className="footer_lattice" aria-hidden="true">
          <img src={asset("/cn-lattice.jpg")} alt="" />
        </div>
        <div className="footer_row">
          <p>
            © 2015 {profile.firstname} {profile.lastname}
            <span> 中国</span>
          </p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            回到顶部 · Back to top
          </button>
        </div>
      </footer>

      {showScroll ? (
        <button
          className="scroll_up"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
        >
          ↑
        </button>
      ) : null}
    </div>
  );
}
