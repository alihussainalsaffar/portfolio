import dynamic from "next/dynamic";
import { Suspense } from "react";
import Hero from "@/components/sections/Hero";
import GitHubProjects from "@/components/sections/GitHubProjects";
import { RepoGridSkeleton } from "@/components/sections/GitHubGrid";

/*
 * Below-the-fold sections are dynamically imported so the initial
 * bundle stays lean — each section ships as its own chunk.
 */
const About = dynamic(() => import("@/components/sections/About"));
const Timeline = dynamic(() => import("@/components/sections/Timeline"));
const Education = dynamic(() => import("@/components/sections/Education"));
const Skills = dynamic(() => import("@/components/sections/Skills"));
const TechStack = dynamic(() => import("@/components/sections/TechStack"));
const FeaturedProjects = dynamic(
  () => import("@/components/sections/FeaturedProjects")
);
const Achievements = dynamic(
  () => import("@/components/sections/Achievements")
);
const Journey = dynamic(() => import("@/components/sections/Journey"));
const Philosophy = dynamic(() => import("@/components/sections/Philosophy"));
const Stats = dynamic(() => import("@/components/sections/Stats"));
const Contact = dynamic(() => import("@/components/sections/Contact"));
const Footer = dynamic(() => import("@/components/chrome/Footer"));

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <About />
      <Timeline />
      <Education />
      <Skills />
      <TechStack />
      <FeaturedProjects />
      <Suspense fallback={<RepoGridSkeleton />}>
        <GitHubProjects />
      </Suspense>
      <Achievements />
      <Journey />
      <Philosophy />
      <Stats />
      <Contact />
      <Footer />
    </main>
  );
}
