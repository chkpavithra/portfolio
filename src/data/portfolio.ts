// ─────────────────────────────────────────────────────────────────────────────
// Portfolio content — SINGLE SOURCE OF TRUTH for the whole site.
// All facts come from Pavithra's LinkedIn profile (last synced 2026-12-27).
// Edit content here only; every component reads from this file.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "Pavithra Chandrasekhar",
  pronouns: "She/Her",
  headline:
    "SharePoint & Power Platform Developer | SPFx, React, TypeScript | Power Apps, Power Automate, Dataverse | SharePoint Migration | Microsoft 365 | Copilot & AI Integrations | Azure, AWS & Claude Certified",
  location: "Newark, Delaware, United States",
  connections: "500+",
  /** Continuous work history since May 2018 (see `experience`). */
  yearsExperience: "8+",
  siteUrl: "https://pavithra.devrapper.com",
  resumePath: "/Pavithra-Chandrasekhar-Resume.pdf",
  openToWork: "Open to work · United States | Remote",
  linkedInUrl: "https://www.linkedin.com/in/pavithra-chandrasekhar-0906a0206",
  email: "chkpavithra@gmail.com",
};

export const about: string[] = [
  "I'm a SharePoint & Microsoft Power Platform Developer with experience building enterprise collaboration solutions, custom applications, and workflow automation using SharePoint Online, SPFx, Power Apps, Power Automate, Dataverse, and Microsoft 365.",
  "My technical experience includes SPFx development with React, JavaScript, TypeScript, HTML, and CSS, along with SharePoint customization, migration, document management, permissions, and integrations using Microsoft Graph and REST APIs. I also build Power Apps, automated approval and business workflows, and Power BI dashboards to improve productivity and streamline business processes.",
  "I'm also expanding my work into AI-enabled solutions using Microsoft Copilot, GitHub Copilot, Claude, and modern AI integrations within Microsoft 365 and Power Platform environments.",
  "I enjoy turning business requirements into scalable, user-friendly solutions that simplify processes, improve collaboration, and deliver measurable business value.",
];

export const coreSkills: string[] = [
  "SharePoint Online",
  "SPFx",
  "React",
  "TypeScript",
  "Power Apps",
  "Power Automate",
  "Dataverse",
  "Power BI",
  "Microsoft 365",
  "SharePoint Migration",
  "Workflow Automation",
  "Microsoft Graph API",
  "AI Integrations",
];

/** Skills highlighted on LinkedIn's About section. */
export const topSkills: string[] = [
  "Microsoft Power Apps",
  "Microsoft Power Automate",
  "Microsoft Power BI",
  "Azure Logic Apps",
  "React.js",
];

// ── Experience ───────────────────────────────────────────────────────────────

export interface Contribution {
  heading?: string;
  text: string;
}

export interface Role {
  title: string;
  /** "YYYY-MM" — used to plot the career timeline. */
  start: string;
  /** "YYYY-MM" or "present". */
  end: string;
  startLabel: string;
  endLabel: string;
  durationLabel?: string;
  contributions: Contribution[];
  technologies: string[];
}

export interface Company {
  company: string;
  employmentType: string;
  location?: string;
  roles: Role[];
}

export const experience: Company[] = [
  {
    company: "Self-Employed",
    employmentType: "Freelance",
    location: "Remote",
    roles: [
      {
        title: "Microsoft 365 Developer | Power Platform, Copilot & AI Consultant",
        start: "2024-09",
        end: "present",
        startLabel: "Sep 2024",
        endLabel: "Present",
        contributions: [
          {
            heading: "Power Platform & SharePoint",
            text: "Deliver SharePoint Online and Power Platform solutions, including Power Apps, Power Automate, and Dataverse, for business and operational requirements as an independent contractor.",
          },
          {
            heading: "Copilot & AI",
            text: "Build Copilot Studio agents and AI-assisted workflows, and implement AI across solutions.",
          },
          {
            heading: "Delivery",
            text: "Support Power Platform solutions through testing, deployment, and documentation.",
          },
        ],
        technologies: [
          "SharePoint Online",
          "Power Apps",
          "Power Automate",
          "Dataverse",
          "Power BI",
          "Copilot Studio",
        ],
      },
    ],
  },
  {
    company: "DXC Technology",
    employmentType: "Full-time · 4 yrs 4 mos",
    location: "Bengaluru, Karnataka, India",
    roles: [
      {
        title: "Analyst 1 Cloud Engineer",
        start: "2023-07",
        end: "2024-08",
        startLabel: "Jul 2023",
        endLabel: "Aug 2024",
        durationLabel: "1 yr 2 mos",
        contributions: [
          {
            heading: "SharePoint Internal Portal Implementation",
            text: "Led end-to-end development and deployment of internal SharePoint portals, with intuitive interfaces and dashboards that give employees faster access to critical information. Built with SPFx and REST APIs.",
          },
          {
            heading: "Power Apps Projects",
            text: "Led multiple Canvas and Model-Driven app projects, designing the data models and workflows that automated manual processes, and integrated them with SharePoint, Power Automate, and Microsoft 365.",
          },
          {
            heading: "Team Leadership",
            text: "Led a team of developers on Power Apps projects, giving technical guidance and mentorship, and turned stakeholder requirements into technical solutions.",
          },
        ],
        technologies: [
          "SharePoint Online",
          "SPFx Framework",
          "REST API",
          "Power Apps",
          "Power Automate",
          "Microsoft 365",
          "React",
          "TypeScript",
          "JavaScript",
          "Azure services",
        ],
      },
      {
        title: "Associate Professional Software Engineer",
        start: "2020-05",
        end: "2023-07",
        startLabel: "May 2020",
        endLabel: "Jul 2023",
        durationLabel: "3 yrs 3 mos",
        contributions: [
          {
            heading: "SharePoint Migration Projects",
            text: "Led migrations of legacy SharePoint environments to SharePoint Online with Quest and Seascape: assessed data structures and workflows, planned the migration for each client, and automated repetitive tasks with PowerShell while protecting data integrity and compliance.",
          },
          {
            heading: "Optimizing Post-Migration Systems",
            text: "Rebuilt and automated workflows with Power Automate, provided post-migration troubleshooting and performance tuning, and wrote best-practice guides for future migrations.",
          },
        ],
        technologies: [
          "Quest",
          "Seascape",
          "SharePoint Online",
          "PowerShell",
          "Power Automate",
          "SharePoint Designer",
        ],
      },
    ],
  },
  {
    company: "Upwork",
    employmentType: "Freelance",
    location: "India · Remote",
    roles: [
      {
        title: "SharePoint Developer",
        start: "2018-05",
        end: "2020-12",
        startLabel: "May 2018",
        endLabel: "Dec 2020",
        durationLabel: "2 yrs 8 mos",
        contributions: [
          {
            text: "Designed and built business applications for a range of freelance clients.",
          },
          { text: "Developed Canvas and Model-Driven Power Apps." },
          { text: "Automated workflows with Power Automate." },
          {
            text: "Built SharePoint SPFx web parts with React and TypeScript.",
          },
          {
            text: "Integrated Microsoft 365 tools into client solutions.",
          },
        ],
        technologies: ["Power Apps", "Power Automate", "SPFx", "React", "TypeScript", "Microsoft 365"],
      },
    ],
  },
];

// ── Certifications ───────────────────────────────────────────────────────────

export type CertIssuerGroup = "Anthropic" | "Microsoft" | "LinkedIn" | "AWS" | "TestGorilla";

export interface Credential {
  name: string;
  issuer: string;
  /** Used for the dashboard donut chart grouping. */
  issuerGroup: CertIssuerGroup;
  /** Courses and assessments are listed apart from proctored certifications. */
  kind: "certification" | "course";
  issuedLabel: string;
  expiresLabel?: string;
  expired?: boolean;
  credentialId?: string;
  /** Public page where a recruiter can check the credential. */
  verifyUrl?: string;
}

export const credentials: Credential[] = [
  {
    name: "Claude Certified Architect – Professional (CCAR-P)",
    issuer: "Anthropic",
    issuerGroup: "Anthropic",
    kind: "certification",
    issuedLabel: "Issued Dec 2026",
    expiresLabel: "Expires Dec 2027",
    credentialId: "b296a077-1c2f-4827-b477-13a06f68b2b0",
    verifyUrl: "https://www.credly.com/badges/b296a077-1c2f-4827-b477-13a06f68b2b0/public_url",
  },
  {
    name: "Claude Certified Architect – Foundations (CCAR-F)",
    issuer: "Anthropic",
    issuerGroup: "Anthropic",
    kind: "certification",
    issuedLabel: "Issued Dec 2026",
    expiresLabel: "Expires Dec 2027",
    credentialId: "c4329cf9-c566-4807-a55f-ce2219bc126e",
    verifyUrl: "https://www.credly.com/badges/c4329cf9-c566-4807-a55f-ce2219bc126e/public_url",
  },
  {
    name: "Claude Certified Developer – Foundations (CCDV-F)",
    issuer: "Anthropic",
    issuerGroup: "Anthropic",
    kind: "certification",
    issuedLabel: "Issued Dec 2026",
    expiresLabel: "Expires Dec 2027",
    verifyUrl: "https://www.credly.com/badges/08c1e8c0-8e5f-4b2f-8723-46a7b534c4d6",
  },
  {
    name: "Claude Certified Associate – Foundations (CCAO-F)",
    issuer: "Anthropic",
    issuerGroup: "Anthropic",
    kind: "certification",
    issuedLabel: "Issued Nov 2026",
    expiresLabel: "Expires Nov 2027",
    credentialId: "d8f6608d-e378-49e2-8601-d29e480f2eab",
    verifyUrl: "https://www.credly.com/badges/d8f6608d-e378-49e2-8601-d29e480f2eab/public_url",
  },
  {
    name: "Microsoft Certified: Azure AI Apps and Agents Developer Associate",
    issuer: "Microsoft",
    issuerGroup: "Microsoft",
    kind: "certification",
    issuedLabel: "Issued Oct 2026",
    expiresLabel: "Expires Oct 2027",
    credentialId: "3C47C4E1AA45A7A1",
    verifyUrl: "https://learn.microsoft.com/en-us/users/pavithrachandrasekhar-2110/credentials/3c47c4e1aa45a7a1",
  },
  {
    name: "Microsoft Certified: Power Platform Developer Associate (PL-400)",
    issuer: "Microsoft",
    issuerGroup: "Microsoft",
    kind: "certification",
    issuedLabel: "Issued Aug 2026",
    expiresLabel: "Expires Aug 2027",
    credentialId: "731A62AD7A50F131",
    verifyUrl: "https://learn.microsoft.com/api/credentials/share/en-us/pavithrachandrasekhar-2110/731A62AD7A50F131?sharingId=54515882C5BDFA05",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    issuerGroup: "AWS",
    kind: "certification",
    issuedLabel: "Issued Aug 2023",
    expiresLabel: "Expired Aug 2026",
    expired: true,
  },
  {
    name: "Microsoft Certified: Power Platform Fundamentals (PL-900)",
    issuer: "Microsoft",
    issuerGroup: "Microsoft",
    kind: "certification",
    issuedLabel: "Issued Sep 2022",
    verifyUrl: "https://www.credly.com/badges/e95b4e8f-950f-4d1b-b28e-7c1c0c865f99/linked_in_profile",
  },
  {
    name: "Microsoft Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    issuerGroup: "Microsoft",
    kind: "certification",
    issuedLabel: "Issued Jun 2021",
    verifyUrl: "https://www.credly.com/badges/42cfbc13-874f-47f8-8256-fce7f98b7e32",
  },
  {
    name: "Problem Solving – 97th percentile",
    issuer: "TestGorilla",
    issuerGroup: "TestGorilla",
    kind: "course",
    issuedLabel: "Issued Dec 2026",
  },
  {
    name: "Power BI Essential Training",
    issuer: "LinkedIn Learning",
    issuerGroup: "LinkedIn",
    kind: "course",
    issuedLabel: "Issued Dec 2024",
    verifyUrl: "https://www.linkedin.com/learning/certificates/bfaf5e8a340a74540090f071b1f9fa50b423a220665eb0e46c665769197f8c6d/",
  },
  {
    name: "SharePoint Workflow Automation: Nintex",
    issuer: "LinkedIn Learning",
    issuerGroup: "LinkedIn",
    kind: "course",
    issuedLabel: "Issued Dec 2024",
    verifyUrl: "https://www.linkedin.com/learning/certificates/a0b6e9fada5cef3d6982b64fce1542eade173d6c103fde10a4a8ba8bf3371245/",
  },
];

export const certifications = credentials.filter((c) => c.kind === "certification");
export const courses = credentials.filter((c) => c.kind === "course");

// ── Education ────────────────────────────────────────────────────────────────

export interface Education {
  school: string;
  degree: string;
  start: string;
  end: string;
  startLabel: string;
  endLabel: string;
  inProgress?: boolean;
}

export const education: Education[] = [
  {
    school: "Indiana Wesleyan University",
    degree: "Master's Degree, Data Analytics",
    start: "2026-09",
    end: "present",
    startLabel: "Sep 2026",
    endLabel: "Present",
    inProgress: true,
  },
  {
    school: "Visvesvaraya Technological University",
    degree: "Bachelor's degree, Electrical, Electronics and Communications Engineering",
    start: "2016-04",
    end: "2020-07",
    startLabel: "Apr 2016",
    endLabel: "Jul 2020",
  },
];

// ── Skills & languages ───────────────────────────────────────────────────────

export interface SkillGroup {
  name: string;
  /** Accent color used in charts and group markers. */
  color: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    name: "AI & Agentic",
    color: "#8764B8",
    skills: [
      "Microsoft 365 Copilot",
      "Microsoft Copilot",
      "GitHub Copilot",
      "Anthropic Claude",
      "Agentic AI Development",
      "AI Agents",
      "Generative AI",
      "Microsoft Copilot Studio",
      "Prompt Engineering",
      "Large Language Models (LLM)",
    ],
  },
  {
    name: "Power Platform & Automation",
    color: "#742774",
    skills: [
      "Microsoft Power Apps",
      "Microsoft Power Automate",
      "Microsoft Power BI",
      "Dataverse",
      "Azure Logic Apps",
      "Workflow Automation",
      "AI Integrations",
    ],
  },
  {
    name: "SharePoint & Microsoft 365",
    color: "#038387",
    skills: [
      "SharePoint",
      "SharePoint Online",
      "SharePoint Framework (SPFx)",
      "Office 365",
      "Microsoft 365",
      "Intranet",
      "Document Management",
      "Records Management",
    ],
  },
  {
    name: "Development",
    color: "#0067B8",
    skills: [
      "JavaScript",
      "TypeScript",
      "React.js",
      "HTML",
      "Bootstrap",
      "Software Development",
      "Microsoft Graph API",
    ],
  },
  {
    name: "Data & Migration",
    color: "#107C10",
    skills: ["Data Integration", "Data Migration", "ShareGate", "Seascape tool", "Quest tool"],
  },
];

export const languages: string[] = ["English", "Kannada", "Tamil", "Telugu"];

// ── Toolkit / representative solution visuals ────────────────────────────────

export interface SolutionCard {
  title: string;
  product: string;
  color: string;
  description: string;
  points: string[];
}

export const solutions: SolutionCard[] = [
  {
    title: "SharePoint Online Portal",
    product: "SharePoint · SPFx",
    color: "var(--sharepoint)",
    description:
      "Internal portals with intuitive interfaces and dashboards that enhance employee collaboration and streamline access to critical information.",
    points: ["SPFx web parts in React & TypeScript", "REST API integrations", "Dashboards for critical information"],
  },
  {
    title: "Power Automate Approval Flow",
    product: "Power Automate",
    color: "var(--power-automate)",
    description:
      "Automated approval and business workflows that replace manual processes and connect Power Apps, SharePoint, and Microsoft 365 end to end.",
    points: ["Approval & business workflows", "End-to-end process automation", "Microsoft 365 integrations"],
  },
  {
    title: "Dataverse Data Model",
    product: "Dataverse · Power Apps",
    color: "var(--dataverse)",
    description:
      "Complex data models behind Canvas and Model-Driven Apps, designed to meet diverse business requirements and scale with the organization.",
    points: ["Canvas & Model-Driven Apps", "Complex data models", "SharePoint & M365 integration"],
  },
];
