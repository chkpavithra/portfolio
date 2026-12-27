import type { DemoId } from "./demos";

// One page per role Pavithra is hired for. Every claim here must be backed by portfolio.ts.
// Keep this to roles with their own real evidence: near-identical keyword pages get a site demoted in search.

export interface RolePage {
  slug: string;
  /** Page heading and the phrase recruiters search for. */
  title: string;
  /** Other titles used for the same work. */
  alsoCalled: string[];
  metaTitle: string;
  /** Under 160 characters. */
  description: string;
  lead: string;
  work: { heading: string; text: string; where: string }[];
  tools: string[];
  /** Matched against the start of `Credential.name`. */
  credentials: string[];
  demos: DemoId[];
}

export const rolePages: RolePage[] = [
  {
    slug: "sharepoint-developer",
    title: "SharePoint Developer",
    alsoCalled: ["SPFx Developer", "SharePoint Online Developer", "Microsoft 365 Developer", "SharePoint Migration Specialist"],
    metaTitle: "Pavithra Chandrasekhar | SharePoint Developer, SPFx & Microsoft 365",
    description:
      "Pavithra Chandrasekhar is a SharePoint developer in Newark, Delaware: SPFx web parts in React and TypeScript, SharePoint Online portals and migrations.",
    lead: "I build SharePoint Online portals and SPFx web parts, and I move legacy SharePoint sites to Microsoft 365. SharePoint has been part of every role I've held since 2018.",
    work: [
      {
        heading: "Internal portals",
        text: "Led end-to-end development and deployment of internal SharePoint portals with SPFx and REST APIs, so employees reach critical information faster.",
        where: "DXC Technology, 2023 to 2024",
      },
      {
        heading: "SharePoint migrations",
        text: "Led moves from legacy SharePoint to SharePoint Online with Quest and Seascape: assessed data structures, planned each client's migration and automated repetitive steps with PowerShell.",
        where: "DXC Technology, 2020 to 2023",
      },
      {
        heading: "SPFx web parts",
        text: "Built SharePoint Framework web parts with React and TypeScript for freelance clients.",
        where: "Upwork, 2018 to 2020",
      },
    ],
    tools: ["SharePoint Online", "SharePoint Framework (SPFx)", "React", "TypeScript", "REST API", "Microsoft Graph API", "PowerShell", "Quest", "Seascape", "ShareGate", "Nintex"],
    credentials: ["Microsoft Certified: Power Platform Developer", "Microsoft Azure Fundamentals", "SharePoint Workflow Automation"],
    demos: ["portal", "migration"],
  },
  {
    slug: "power-platform-developer",
    title: "Power Platform Developer",
    alsoCalled: ["Power Apps Developer", "Power Automate Developer", "Dataverse Developer", "Power Platform Consultant"],
    metaTitle: "Pavithra Chandrasekhar | Power Platform Developer, Power Apps",
    description:
      "Pavithra Chandrasekhar is a PL-400 certified Power Platform developer: Canvas and Model-Driven Power Apps, Power Automate flows, Dataverse and Power BI.",
    lead: "I design Power Apps, the Dataverse models behind them and the Power Automate flows that replace manual work. I hold Microsoft's Power Platform Developer Associate certification (PL-400).",
    work: [
      {
        heading: "Canvas and Model-Driven apps",
        text: "Led multiple Power Apps projects, designing the data models and workflows, and connected them to SharePoint, Power Automate and Microsoft 365.",
        where: "DXC Technology, 2023 to 2024",
      },
      {
        heading: "Workflow automation",
        text: "Rebuilt and automated workflows with Power Automate after migrations, then handled troubleshooting and performance tuning.",
        where: "DXC Technology, 2020 to 2023",
      },
      {
        heading: "Leading a team",
        text: "Led a team of developers on Power Apps projects and turned stakeholder requirements into technical solutions.",
        where: "DXC Technology, 2023 to 2024",
      },
      {
        heading: "Independent delivery",
        text: "Deliver Power Apps, Power Automate and Dataverse solutions through testing, deployment and documentation.",
        where: "Self-employed, 2024 to now",
      },
    ],
    tools: ["Power Apps", "Power Automate", "Dataverse", "Power BI", "Azure Logic Apps", "SharePoint Online", "Microsoft 365", "Microsoft Graph API"],
    credentials: ["Microsoft Certified: Power Platform Developer", "Microsoft Certified: Power Platform Fundamentals", "Power BI Essential Training"],
    demos: ["leave-app", "approval", "cases", "report"],
  },
  {
    slug: "copilot-studio-developer",
    title: "Copilot Studio & AI Agent Developer",
    alsoCalled: ["Microsoft Copilot Developer", "AI Agent Developer", "Microsoft 365 AI Consultant"],
    metaTitle: "Pavithra Chandrasekhar | Copilot Studio & AI Agent Developer",
    description:
      "Pavithra Chandrasekhar builds Copilot Studio agents and AI workflows on Microsoft 365. Certified in Azure AI by Microsoft and in Claude by Anthropic.",
    lead: "I build Copilot Studio agents and AI-assisted workflows on Microsoft 365. In 2026 I earned Microsoft's Azure AI certification and four Claude certifications from Anthropic.",
    work: [
      {
        heading: "Copilot Studio agents",
        text: "Build Copilot Studio agents and AI-assisted workflows, and bring AI into existing Power Platform solutions.",
        where: "Self-employed, 2024 to now",
      },
      {
        heading: "The Microsoft 365 side",
        text: "Deliver SharePoint Online, Power Apps, Power Automate and Dataverse solutions as an independent contractor.",
        where: "Self-employed, 2024 to now",
      },
    ],
    tools: ["Microsoft Copilot Studio", "Microsoft 365 Copilot", "GitHub Copilot", "Anthropic Claude", "Prompt Engineering", "Power Automate", "Dataverse", "SharePoint Online"],
    credentials: ["Claude Certified", "Microsoft Certified: Azure AI Apps"],
    demos: ["agent"],
  },
];
