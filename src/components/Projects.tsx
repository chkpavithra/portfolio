import { rolePages } from "@/data/rolePages";
import DemoShowcase from "./DemoShowcase";
import FlowBuilder from "./FlowBuilder";

export function Projects() {
  return (
    <section className="section section-alt" id="projects">
      <div className="section-inner">
        <p className="section-eyebrow">Sample projects</p>
        <h2 className="section-title">See how my solutions work</h2>
        <p className="section-sub">
          Client work is confidential, so these animated samples show the kinds of solutions I build. Names and numbers
          are made up.
        </p>
        <DemoShowcase />
        <ul className="role-links" aria-label="Roles I work in">
          {rolePages.map((r) => (
            <li key={r.slug}>
              <a href={`/${r.slug}/`}>{r.title}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Flows() {
  return (
    <section className="section" id="flows">
      <div className="section-inner">
        <p className="section-eyebrow">Power Automate</p>
        <h2 className="section-title">Build a flow and watch it run</h2>
        <p className="section-sub">Pick a trigger, a step and a result. Any mix of the three is a flow I can build.</p>
        <FlowBuilder />
      </div>
    </section>
  );
}
