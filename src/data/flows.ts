// Parts for the flow builder. Every trigger works with every middle step and every result,
// so the wording must read correctly in all combinations: "{when}, the flow {then} and {finish}."

export interface FlowPart {
  id: string;
  app: string;
  label: string;
  text: string;
  color: string;
}

export const triggers: FlowPart[] = [
  { id: "list", app: "SharePoint", label: "New list item", text: "When someone adds a list item", color: "var(--sharepoint)" },
  { id: "file", app: "SharePoint", label: "File uploaded", text: "When a file is uploaded to a library", color: "var(--sharepoint)" },
  { id: "form", app: "Forms", label: "Form submitted", text: "When a form is submitted", color: "var(--sharepoint)" },
  { id: "email", app: "Outlook", label: "Email arrives", text: "When an email arrives in a shared mailbox", color: "var(--blue)" },
  { id: "button", app: "Power Apps", label: "Button pressed", text: "When someone presses a button in an app", color: "var(--power-apps)" },
  { id: "row", app: "Dataverse", label: "Row changes", text: "When a Dataverse row changes", color: "var(--dataverse)" },
  { id: "teams", app: "Teams", label: "Message posted", text: "When a message is posted in a channel", color: "var(--violet-fg)" },
  { id: "schedule", app: "Schedule", label: "Every Monday, 8 AM", text: "Every Monday at 8 AM", color: "var(--ink-soft)" },
];

export const middles: FlowPart[] = [
  { id: "approve", app: "Approvals", label: "Manager approves", text: "asks a manager to approve", color: "var(--power-automate)" },
  { id: "condition", app: "Control", label: "Check a condition", text: "checks a rule to pick the right path", color: "var(--ink-soft)" },
  { id: "read", app: "AI", label: "Read the content", text: "uses AI to pull out the key details", color: "var(--violet-fg)" },
  { id: "summarise", app: "Copilot", label: "Summarize it", text: "asks Copilot for a short summary", color: "var(--violet-fg)" },
  { id: "lookup", app: "Graph", label: "Look up the person", text: "looks up the person and their manager", color: "var(--blue)" },
  { id: "loop", app: "Control", label: "Repeat for each item", text: "works through each matching item", color: "var(--ink-soft)" },
];

export const results: FlowPart[] = [
  { id: "update", app: "SharePoint", label: "Update the list", text: "updates the SharePoint list", color: "var(--sharepoint)" },
  { id: "record", app: "Dataverse", label: "Create a record", text: "creates a Dataverse record", color: "var(--dataverse)" },
  { id: "post", app: "Teams", label: "Post a card", text: "posts a card in Teams", color: "var(--violet-fg)" },
  { id: "mail", app: "Outlook", label: "Send an email", text: "sends an email", color: "var(--blue)" },
  { id: "pdf", app: "Word", label: "Create a PDF", text: "creates a PDF and files it", color: "var(--blue)" },
  { id: "task", app: "Planner", label: "Assign a task", text: "assigns a task with a due date", color: "var(--ok-fg)" },
  { id: "refresh", app: "Power BI", label: "Refresh the report", text: "refreshes the Power BI report", color: "var(--chip-star)" },
  { id: "api", app: "REST API", label: "Call another system", text: "sends the data to another system", color: "var(--ink-soft)" },
];

export const flowCount = triggers.length * middles.length * results.length;

export const describeFlow = (trigger: FlowPart, middle: FlowPart, result: FlowPart) =>
  `${trigger.text}, the flow ${middle.text} and ${result.text}.`;
