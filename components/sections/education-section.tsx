"use client"

import { motion } from "framer-motion"
import { GraduationCap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const educationData = [
  {
    id: 1,
    degree: "Masters in Robotics",
    university: "Technische Hochschule Deggendorf, Germany",
    year: "2026 – Present",
    badgeColor: "bg-blue-500",
  },
  {
    id: 2,
    degree: "Bachelor of Technology – ECE",
    university: "CVR College of Engineering, Hyderabad",
    year: "2021 – 2025",
    grade: "CGPA: 7.25",
    badgeColor: "bg-purple-500",
  },
  {
    id: 3,
    degree: "Intermediate (MPC)",
    university: "Sri Chaitanya Junior College, Hyderabad",
    year: "2019 – 2021",
    grade: "94.6%",
    badgeColor: "bg-green-500",
  },
  {
    id: 4,
    degree: "Class 10th (SSC)",
    university: "Warangal Public School, Warangal",
    year: "2019",
    grade: "86.4%",
    badgeColor: "bg-orange-500",
  },
]

export default function EducationSection() {
  return (
    <motion.section
      id="education"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
      className="py-20 relative"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center gap-3 mb-4 text-cyan-300">
            <GraduationCap className="h-8 w-8" />
            <span className="text-sm uppercase tracking-[0.3em] text-cyan-300">Education</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 liquid-gradient font-sora">Academic Journey</h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            A carefully curated progression from secondary schooling through a robotics master&apos;s, built on strong technical foundations and academic performance.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-cyan-400 to-purple-500/50" />

          <div className="space-y-10">
            {educationData.map((entry, index) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative flex flex-col lg:flex-row lg:items-start lg:justify-between"
              >
                <div className="lg:w-1/2 lg:pr-8 lg:text-right">
                  <div className={`inline-flex items-center justify-center rounded-full ${entry.badgeColor} h-16 w-16 text-2xl text-white lg:ml-auto`}>
                    🎓
                  </div>
                  <div className="mt-6 text-white/70 text-sm uppercase tracking-[0.25em] lg:pr-12">
                    {entry.year}
                  </div>
                </div>

                <div className="lg:w-1/2 lg:pl-8">
                  <Card className="glass-morphism border border-white/10 rounded-[2rem] p-6">
                    <CardContent className="space-y-5">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <span className={`inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300`}>
                            {entry.degree}
                          </span>
                          <h3 className="text-2xl font-bold text-white mt-4">{entry.university}</h3>
                        </div>
                      </div>

                      {entry.grade && (
                        <div className="text-white/70 space-y-2">
                          <div className="flex gap-3 items-start">
                            <span className="mt-1 h-2 w-2 rounded-full bg-cyan-400" />
                            <p>Grade: {entry.grade}</p>
                          </div>
                        </div>
                      )}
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