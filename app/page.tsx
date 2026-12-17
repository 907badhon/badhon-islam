import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { HeroCanvas } from "@/components/three/HeroCanvas";
import { ConstellationBackground } from "@/components/ui/ConstellationBackground";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { FloatingSectionRail } from "@/components/ui/FloatingSectionRail";
import { Preloader } from "@/components/sections/Preloader";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PrinciplesSection } from "@/components/sections/PrinciplesSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <ConstellationBackground />
      <HeroCanvas />
      <ScrollProgress />
      <Preloader />
      <CustomCursor />
      <CommandPalette />
      <FloatingSectionRail />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <SectionDivider />
        <AboutSection />
        <SectionDivider />
        <SkillsSection />
        <SectionDivider />
        <ExperienceSection />
        <SectionDivider />
        <ProjectsSection />
        <SectionDivider />
        <ServicesSection />
        <SectionDivider />
        <PrinciplesSection />
        <SectionDivider />
        <ContactSection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
