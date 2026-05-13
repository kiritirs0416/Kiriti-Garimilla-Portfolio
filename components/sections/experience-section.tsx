"use client"

import { motion } from "framer-motion"
import { Briefcase } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const experienceData = [
  {
    id: 1,
    role: "Embedded System Developer Intern",
    company: "AICTE Edu-skills Virtual Internship",
    location: "Hyderabad",
    duration: "July 2024 – Sept 2024",
    points: [
      "Participated in simulation studies and testing to validate system performance",
      "Collaborated with senior engineers on R&D and prototype development",
    ],
  },
  {
    id: 2,
    role: "Organizing Committee Member & Fundraiser",
    company: "Street Cause India",
    location: "Hyderabad",
    duration: "Nov 2023 – April 2024",
    points: [
      "Planned and executed social initiatives for underprivileged communities",
      "Managed logistics, budgeting, and stakeholder communication for charity events",
      "Developed leadership and project management skills",
    ],
  },
  {
    id: 3,
    role: "Tutor and Mentor",
    company: "Bright Institute of Handwriting and Abacus",
    location: "Warangal",
    duration: "June 2022 – Aug 2024",
    points: [
      "Guided 15 students to complete their abacus certification course",
      "Enhanced mental ability through data visualization and brain gym techniques",
    ],
  },
]

export default function ExperienceSection() {
  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
      className="py-20 relative"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center gap-3 mb-4 text-cyan-300">
            <Briefcase className="h-8 w-8" />
            <span className="text-sm uppercase tracking-[0.3em] text-cyan-300">Experience</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 liquid-gradient font-sora">Professional Experience</h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            A timeline of professional roles and mentoring experience showing practical engineering, leadership, and academic collaboration.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-cyan-400 to-purple-500/50" />

          <div className="space-y-10">
            {experienceData.map((entry, index) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative flex flex-col lg:flex-row lg:items-start lg:justify-between"
              >
                <div className="lg:w-1/2 lg:pr-8 lg:text-right">
                  <div className="inline-flex items-center justify-center rounded-full bg-cyan-400/10 border border-cyan-400/20 h-16 w-16 text-2xl text-cyan-300 lg:ml-auto">
                    💼
                  </div>
                  <div className="mt-6 text-white/70 text-sm uppercase tracking-[0.25em] lg:pr-12">
                    {entry.duration} · {entry.location}
                  </div>
                </div>

                <div className="lg:w-1/2 lg:pl-8">
                  <Card className="glass-morphism border border-white/10 rounded-[2rem] p-6">
                    <CardContent className="space-y-5">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                            {entry.role}
                          </span>
                          <h3 className="text-2xl font-bold text-white mt-4">{entry.company}</h3>
                        </div>
                      </div>

                      <div className="text-white/70 space-y-2">
                        {entry.points.map((point) => (
                          <div key={point} className="flex gap-3 items-start">
                            <span className="mt-1 h-2 w-2 rounded-full bg-cyan-400" />
                            <p>{point}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  )
}