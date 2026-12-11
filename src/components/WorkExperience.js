import mercariLogo from "../assets/img/mercari-logo.png";
import rngplayLogo from "../assets/img/rngplay-logo.png";
import simpechLogo from "../assets/img/simpech-logo.png";
import reingamesLogo from "../assets/img/reingames-logo.png";
import "./Styles/WorkExperience.css";
import { resetPointerEffects, updatePointerEffects } from "../utils/pointerEffects";
import { useEffect, useRef } from "react";

const experiences = [
  {
    company: "Mercari Software Technology India",
    role: "Full Stack Engineer (Full-time)",
    startDate: "Jan 2026",
    endDate: "Present",
    logo: mercariLogo,
    highlights: [
      "Delivered an ASDD-kit internal AI plugin for the Yuyu Mercari iOS project, streamlining development and shortening dev cycles.",
      "Presented technical outcomes at India all-hands, translating engineering work into clear business value.",
      "Built an n8n-based workflow to automate TDD review checks, improving review consistency.",
      "Implemented end-to-end (E2E) testing on iOS for stronger release confidence through automated regression coverage.",
      "Delivered an ActiveSDK PoC for 3DS credit-card payment authentication.",
    ],
  },
  {
    company: "RNGPlay",
    role: "Full Stack Development Intern",
    startDate: "May 2025",
    endDate: "Jun 2025",
    logo: rngplayLogo,
    highlights: [
      "Built Spring Boot APIs for slot and cluster-matching games with RTP, wildcards, and simulation tools.",
      "Developed a secure, modular backend for a journal app with CRUD operations.",
    ],
  },
  {
    company: "Simpech",
    role: "Software Development Intern",
    startDate: "Mar 2025",
    endDate: "Apr 2025",
    logo: simpechLogo,
    highlights: [
      "Built a Certificate Generator Dashboard micro-service for a Virtual Classroom platform.",
      "Developed backend in Go with MongoDB for scalable data handling.",
      "Created responsive frontend using React, Vite, and Tailwind CSS.",
    ],
  },
  {
    company: "Rein Games Pvt Ltd",
    role: "Mobile Development Intern",
    startDate: "Jun 2024",
    endDate: "Jul 2024",
    logo: reingamesLogo,
    highlights: [
      "Created the frontend for the Leads Management System on web and mobile using React Native CLI and Expo.",
      "Designed responsive, interactive user interfaces for a smooth cross-platform experience.",
    ],
  },
];

function getExperiencePeriod(job, now = new Date()) {
  const start = new Date(`${job.startDate} 1`);
  const isOngoing = job.endDate === "Present";
  const end = isOngoing ? now : new Date(`${job.endDate} 1`);
  const totalMonths = Math.max(
    0,
    (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth()
  );
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const duration = [
    years ? `${years} yr${years === 1 ? "" : "s"}` : null,
    months ? `${months} mo${months === 1 ? "" : "s"}` : null,
  ].filter(Boolean).join(" ") || "Less than a month";

  return `${job.startDate} – ${job.endDate} · ${duration}`;
}

function TimelineEntry({ job, align, index }) {
  return (
    <div
      className={`timeline-entry timeline-entry--${align}`}
      style={{ "--entry-delay": `${index * 140}ms` }}
    >
      <div className="timeline-entry-marker">
        <div className="timeline-node">
          <span className="timeline-node-ring" aria-hidden="true" />
          <div className="experience-logo-wrap">
            <span className="logo-glow logo-glow--inner" aria-hidden="true" />
            <span className="logo-glow logo-glow--outer" aria-hidden="true" />
            <img
              src={job.logo}
              alt={`${job.company} logo`}
              className="experience-logo"
            />
          </div>
        </div>
      </div>

      <article className="timeline-entry-body" onMouseMove={(event) => updatePointerEffects(event, 10)} onMouseLeave={resetPointerEffects}>
        <span className="timeline-period">{getExperiencePeriod(job)}</span>
        <h3 className="timeline-role">{job.role}</h3>
        <h4 className="timeline-company">{job.company}</h4>
        <ul className="timeline-highlights">
          {job.highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </article>
    </div>
  );
}

export default function WorkExperience() {
  const timelineRef = useRef(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return undefined;

    let frame = null;
    const updateTraveler = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        const bounds = timeline.getBoundingClientRect();
        const travel = Math.min(1, Math.max(0, (window.innerHeight * 0.58 - bounds.top) / bounds.height));
        timeline.style.setProperty("--timeline-travel", `${travel * 100}%`);
        frame = null;
      });
    };

    updateTraveler();
    window.addEventListener("scroll", updateTraveler, { passive: true });
    window.addEventListener("resize", updateTraveler);
    return () => {
      window.removeEventListener("scroll", updateTraveler);
      window.removeEventListener("resize", updateTraveler);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="experience-section" id="experience">
      <div className="skills-background">
        <div className="bg-decoration bg-decoration-1"></div>
        <div className="bg-decoration bg-decoration-2"></div>
      </div>

      <div className="skills-container">
        <div className="skills-header">
          <h2 className="skills-title">Work Experience</h2>
          <p className="skills-description">
            I&apos;ve learned the most by building with real teams, shipping iOS features, game backends,
            and tools people actually use. Here&apos;s a look at where that journey has taken me so far.
          </p>
        </div>

        <div className="experience-timeline" ref={timelineRef}>
          <div className="timeline-rail" aria-hidden="true">
            <div className="timeline-rail-glow" />
            <div className="timeline-rail-line" />
            <div className="timeline-rail-progress" />
            <div className="timeline-traveler" />
          </div>

          <div className="timeline-entries">
            {experiences.map((job, index) => (
              <TimelineEntry
                key={job.company}
                job={job}
                align={index % 2 === 0 ? "left" : "right"}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
