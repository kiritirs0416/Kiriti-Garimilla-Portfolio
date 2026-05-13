"use client"
import { motion } from "framer-motion"

export default function AboutSection() {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 liquid-gradient font-sora">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A proactive and motivated Robotics Master&apos;s student at THD Germany with strong skills in embedded systems, IoT, Python, and real-time image processing. Passionate about building impactful hardware-software integrated solutions in Robotics, AI, and Embedded Systems. Committed to continuous learning and innovation.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

