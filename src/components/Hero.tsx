import { about, certifications, coreSkills, profile } from "@/data/portfolio";
import CopilotRibbon from "./CopilotRibbon";
import ProfileOrbit from "./ProfileOrbit";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copilot" aria-hidden="true">
        <div className="hero-copilot-float">
          <CopilotRibbon size={300} spin />
        </div>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <span className="badge-open">● {profile.openToWork}</span>
          <h1 className="hero-name">{profile.name}</h1>
          <p className="hero-alias">Also known as {profile.shortName}</p>
          <p className="hero-headline">{profile.headline}</p>

          <p className="hero-proof">
            <strong>{profile.yearsExperience}</strong> years of experience&nbsp;&nbsp;·&nbsp;&nbsp;
            <strong>{certifications.length}</strong> certifications&nbsp;&nbsp;·&nbsp;&nbsp;{profile.location}
          </p>

          <div className="hero-ctas">
            <a className="btn btn-primary btn-lg" href={profile.linkedInUrl} target="_blank" rel="noreferrer">
              Connect on LinkedIn
            </a>
            <a className="btn btn-outline btn-lg" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <a className="btn btn-outline btn-lg" href={profile.resumePath} download>
              Download résumé
            </a>
          </div>

          <p className="hero-about">
            {about[0]} <a href="/about/">More about {profile.name}</a>
          </p>

          <ul className="chip-row" aria-label="Core skills">
            {coreSkills.map((skill) => (
              <li key={skill} className="chip">
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-orbit-side">
          <ProfileOrbit />
        </div>
      </div>
    </section>
  );
}
