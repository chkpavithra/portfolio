"use client";

import { useRef, useState } from "react";
import {
  certifications,
  courses,
  education,
  experience,
  languages,
  skillGroups,
  topSkills,
  type Credential,
} from "@/data/portfolio";

const TABS = ["Experience", "Certifications", "Education", "Skills & Languages"] as const;
type Tab = (typeof TABS)[number];

const PANELS: Record<Tab, () => React.JSX.Element> = {
  Experience: ExperienceTab,
  Certifications: CertificationsTab,
  Education: EducationTab,
  "Skills & Languages": SkillsTab,
};

function ExperienceTab() {
  return (
    <div className="exp-list">
      {experience.map((company) => (
        <article className="company" key={company.company}>
          <header className="company-head">
            <h3>{company.company}</h3>
            <p className="company-meta">
              {company.employmentType}
              {company.location ? ` · ${company.location}` : ""}
            </p>
          </header>
          {company.roles.map((role) => (
            <div className="role" key={role.title}>
              <div className="role-head">
                <h4>{role.title}</h4>
                <span className="role-dates">
                  {role.startLabel} – {role.endLabel}
                  {role.durationLabel ? ` · ${role.durationLabel}` : ""}
                </span>
              </div>
              <ul className="contrib-list">
                {role.contributions.map((c, i) => (
                  <li key={i}>
                    {c.heading ? <strong>{c.heading}: </strong> : null}
                    {c.text}
                  </li>
                ))}
              </ul>
              <p className="tech-line">
                <span>Technologies:</span> {role.technologies.join(", ")}
              </p>
            </div>
          ))}
        </article>
      ))}
    </div>
  );
}

const ISSUER_BAR: Record<string, string> = {
  Anthropic: "#D97757",
  TestGorilla: "#8A8886",
  Microsoft: "#0067B8",
  LinkedIn: "#0A66C2",
  AWS: "#FF9900",
};

function CertGrid({ items }: { items: Credential[] }) {
  return (
    <div className="cert-grid">
      {items.map((cert) => (
        <article className="cert-card" key={cert.name}>
          <span className="cert-bar" style={{ background: ISSUER_BAR[cert.issuerGroup] }} />
          <h4>{cert.name}</h4>
          <p className="cert-issuer">{cert.issuer}</p>
          <p className="cert-dates">
            {cert.issuedLabel}
            {cert.expiresLabel && !cert.expired ? ` · ${cert.expiresLabel}` : ""}
          </p>
          {cert.credentialId ? <p className="cert-cred">Credential ID: {cert.credentialId}</p> : null}
          {cert.expired ? <span className="badge-expired">{cert.expiresLabel}</span> : null}
          {cert.verifyUrl ? (
            <a
              className="cert-verify"
              href={cert.verifyUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Verify ${cert.name}`}
            >
              Verify credential ↗
            </a>
          ) : null}
        </article>
      ))}
    </div>
  );
}

function CertificationsTab() {
  return (
    <>
      <h3 className="cert-subhead">Certifications</h3>
      <CertGrid items={certifications} />
      <h3 className="cert-subhead">Courses &amp; assessments</h3>
      <CertGrid items={courses} />
    </>
  );
}

function EducationTab() {
  return (
    <div className="edu-list">
      {education.map((edu) => (
        <article className="edu-card" key={edu.school}>
          <h4>{edu.school}</h4>
          <p className="edu-degree">{edu.degree}</p>
          <p className="edu-dates">
            {edu.startLabel} – {edu.endLabel}
            {edu.inProgress ? <span className="badge-progress">In progress</span> : null}
          </p>
        </article>
      ))}
    </div>
  );
}

function SkillsTab() {
  return (
    <div>
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.name}>
            <h4>
              <span className="legend-swatch" style={{ background: group.color }} />
              {group.name}
            </h4>
            <ul className="chip-row">
              {group.skills.map((skill) => (
                <li key={skill} className={`chip ${topSkills.includes(skill) ? "chip-top" : ""}`}>
                  {skill}
                  {topSkills.includes(skill) ? <span className="chip-star" aria-label="Top skill"> ★</span> : null}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="skill-group">
        <h4>Languages</h4>
        <ul className="chip-row">
          {languages.map((lang) => (
            <li key={lang} className="chip">
              {lang}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Credentials() {
  const [tab, setTab] = useState<Tab>("Experience");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onTabKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = TABS.length - 1;
    const next =
      e.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setTab(TABS[next]);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="section section-alt" id="credentials">
      <div className="section-inner">
        <p className="section-eyebrow">Everything in one place</p>
        <h2 className="section-title">Experience, certifications &amp; skills</h2>
        <p className="section-sub">Every role, certification, degree, and skill — straight from my LinkedIn profile.</p>

        <div className="tabs" role="tablist" aria-label="Experience and credentials">
          {TABS.map((t, i) => (
            <button
              key={t}
              type="button"
              role="tab"
              id={`credentials-tab-${i}`}
              aria-controls={`credentials-panel-${i}`}
              tabIndex={tab === t ? 0 : -1}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              onKeyDown={(e) => onTabKeyDown(e, i)}
              aria-selected={tab === t}
              className={`tab ${tab === t ? "tab-active" : ""}`}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Every panel is in the page, so search engines can read the hidden ones too. */}
        {TABS.map((t, i) => {
          const Panel = PANELS[t];
          return (
            <div
              key={t}
              className="tab-panel"
              id={`credentials-panel-${i}`}
              role="tabpanel"
              tabIndex={0}
              aria-labelledby={`credentials-tab-${i}`}
              hidden={tab !== t}
            >
              <Panel />
            </div>
          );
        })}
      </div>
    </section>
  );
}
