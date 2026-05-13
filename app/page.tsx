import HeroSection from "@/components/sections/hero-section"
import AboutSection from "@/components/sections/about-section"
import SkillsSection from "@/components/sections/skills-section"
import EducationSection from "@/components/sections/education-section"
import ExperienceSection from "@/components/sections/experience-section"
import ProjectsSection from "@/components/sections/projects-section"
import ContactSection from "@/components/sections/contact-section"
import Navigation from "@/components/navigation"

const certifications = [
  "Foundations of Cybersecurity — Google, Coursera | May 2024",
  "Play It Safe: Manage Security Risks — Google, Coursera | Aug 2024",
  "Connect and Protect: Networks and Network Security — Google, Coursera | Sept 2025",
  "Google AI Essentials — Google, Coursera | Jan 2025",
  "Space Science and Technology Awareness Training (START) — ISRO | Feb 2025",
  "Introduction to Business Analytics — Coursera | April 2025",
  "Foundations of Project Management — Coursera | June 2025",
]

function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 liquid-gradient font-sora">Certifications</h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Professional credentials and continued learning across cybersecurity, AI, analytics, space science, and project management.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <div key={cert} className="glass-morphism border border-white/10 rounded-3xl p-6">
              <p className="text-white/80">{cert}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <EducationSection />
      <ProjectsSection />
      <SkillsSection />
      <CertificationsSection />
      <ContactSection />
    </main>
  )
}
