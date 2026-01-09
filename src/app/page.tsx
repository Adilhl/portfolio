// src/app/page.tsx
import Hero from "@/components/hero/Hero";
import AboutIntro from "@/components/about/AboutIntro";
import ServicesGrid from "@/components/services/ServicesGrid";
import ProjectsGrid from "@/components/projects/ProjectsSection";
import Resume from "@/components/resume/ResumeSection";
import Skills from "@/components/skills/Skills";
import BlogPreview from "@/components/blog/BlogPreview";
import ContactForm from "@/components/contact/ContactForm";
import ScrollingText from "@/components/home/ScrollingText";
import AboutOne from "@/components/home/AboutOne";
import ServicesSection from "@/components/services/ServicesSection";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectsSection from "@/components/projects/ProjectsSection";
import ResumeSection from "@/components/resume/ResumeSection";
import Brand from "@/components/home/Brand";
import FaqSection from "@/components/faq/FaqSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ScrollingText />
      <AboutOne />
      <ServicesSection />
      <ProjectsSection />
      <ResumeSection />
      <Skills />
      <Brand />
      <FaqSection />
       {/* RIGHT <AboutIntro />
      <ProjectsGrid />
      <Resume />
      <BlogPreview />
      <ContactForm />*/}
    </>
  );
}
