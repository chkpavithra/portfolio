// Animated sample projects. They are illustrations with made-up data, and the page says so:
// client work is confidential, so nothing here may name a client or claim a real result.

export type DemoId = "portal" | "migration" | "leave-app" | "approval" | "cases" | "report" | "agent";

export interface Demo {
  id: DemoId;
  title: string;
  product: string;
  /** CSS color for the product. */
  color: string;
  summary: string;
  /** What happens on screen, in order. The scene shows step 1 when `step` is 1, and so on. */
  steps: string[];
}

export const demos: Demo[] = [
  {
    id: "portal",
    title: "Employee intranet",
    product: "SharePoint Online · SPFx",
    color: "var(--sharepoint)",
    summary: "A home page built from SPFx web parts, with news, quick links, live numbers and search across every document library.",
    steps: [
      "The site header and navigation load",
      "A news web part pulls the latest posts",
      "Quick links take people to daily tools",
      "A dashboard web part reads live list data",
      "Someone searches for a policy",
      "Search finds the document and its owner",
    ],
  },
  {
    id: "migration",
    title: "Move to SharePoint Online",
    product: "Migration · PowerShell",
    color: "var(--blue)",
    summary: "Old file shares and sites move to Microsoft 365 in planned batches, then every item is counted and permissions are checked.",
    steps: [
      "Scan the old server and list what is there",
      "Map each folder to a new library",
      "Move the first batch",
      "Move the rest",
      "Compare counts and permissions",
      "Hand over with nothing left behind",
    ],
  },
  {
    id: "leave-app",
    title: "Leave request app",
    product: "Power Apps · Canvas",
    color: "var(--power-apps)",
    summary: "Employees ask for time off from their phone. The app checks the balance and saves the request where the approver can see it.",
    steps: [
      "Pick the type of leave",
      "Choose the dates",
      "Add a short reason",
      "Submit from the phone",
      "The app confirms the request",
      "The record appears in the SharePoint list",
    ],
  },
  {
    id: "approval",
    title: "Purchase approval flow",
    product: "Power Automate · Teams",
    color: "var(--power-automate)",
    summary: "A new purchase request finds the right manager, asks in Teams, then updates the list and tells the requester.",
    steps: [
      "A new item starts the flow",
      "The flow looks up the manager",
      "An approval card arrives in Teams",
      "The manager approves it",
      "The list item is updated",
      "The requester gets an email",
    ],
  },
  {
    id: "cases",
    title: "Case management",
    product: "Dataverse · Model-driven app",
    color: "var(--dataverse)",
    summary: "Support cases follow the same stages every time, with the customer, contacts and activities linked in one data model.",
    steps: [
      "Open a new case",
      "The account and contact link to it",
      "The case moves to Research",
      "Calls and emails are logged as activities",
      "The case moves to Resolve",
      "Close it with the full history kept",
    ],
  },
  {
    id: "report",
    title: "Operations dashboard",
    product: "Power BI",
    color: "var(--chip-star)",
    summary: "Request volumes, response time and status in one report. Pick a region and every chart changes with it.",
    steps: [
      "Headline numbers load",
      "Requests by month build up",
      "The trend line shows response time",
      "Status splits into open and closed",
      "Filter to the East region",
      "Every visual updates together",
    ],
  },
  {
    id: "agent",
    title: "HR help agent",
    product: "Copilot Studio",
    color: "var(--violet-fg)",
    summary: "Employees ask in plain words. The agent answers from company documents, shows its source and can start a flow for them.",
    steps: [
      "An employee asks a question",
      "The agent searches SharePoint",
      "It answers and shows the source",
      "The employee asks it to act",
      "The agent runs a Power Automate flow",
      "The request is booked",
    ],
  },
];
