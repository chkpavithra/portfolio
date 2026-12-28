import { profile } from "./portfolio";

// Must stay true to what the code does. Check it again before adding analytics, a form or an embed.
export const legal = {
  title: "Privacy and terms",
  metaTitle: `Privacy and terms | ${profile.name}`,
  description: `How ${profile.name}'s portfolio handles visitor data, and the terms for using what is on it.`,
  sections: [
    {
      heading: "Who runs this site",
      text: `This is the personal portfolio of ${profile.name}, a software developer in ${profile.location}. It is not a company website, and nothing is sold here.`,
    },
    {
      heading: "What the site collects",
      text: "The site has no analytics, advertising, forms or accounts, and its code sets no cookies. If you switch between light and dark, your browser remembers that choice on your own device. The chat assistant answers inside your browser, so what you type is not sent anywhere.",
    },
    {
      heading: "Hosting and AI agents",
      text: "Hostinger hosts the site and may keep standard server logs, such as IP addresses and pages requested. AI agents can read the site through a read-only endpoint, which does not save the questions it receives.",
    },
    {
      heading: "If you get in touch",
      text: `If you email ${profile.email} or write on LinkedIn, your message is used only to reply to you. You can ask for it to be deleted at any time.`,
    },
    {
      heading: "Using what is here",
      text: "You may share links to this site and use the résumé to consider Pavithra for a role. Please ask before republishing the photo, text or designs.",
    },
    {
      heading: "Sample projects",
      text: "The sample projects and flows are illustrations with made-up names and numbers. They do not show client work. Product names such as Microsoft, SharePoint, Power Platform and Claude belong to their owners, who do not sponsor or endorse this site.",
    },
  ],
};
