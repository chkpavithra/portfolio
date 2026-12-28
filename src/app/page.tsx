import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Dashboard from "@/components/Dashboard";
import Credentials from "@/components/Credentials";
import { Flows, Projects } from "@/components/Projects";
import Reveal from "@/components/Reveal";
import Contact, { Footer } from "@/components/Contact";
import { CopilotField } from "@/components/CopilotRibbon";
import ChatBot from "@/components/ChatBot";
import JsonLd from "@/components/JsonLd";
import { homeJsonLd } from "@/data/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/", types: { "text/markdown": "/md/index.md" } },
};

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd} />
      <CopilotField />
      <Nav />
      <main className="page">
        <Hero />
        <Projects />
        <Flows />
        <Dashboard />
        <Credentials />
        <Contact />
      </main>
      <Footer />
      <ChatBot />
      <Reveal />
    </>
  );
}
