"use client"

import { useRef, useState, useEffect } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Text, OrbitControls } from "@react-three/drei"
import { motion, AnimatePresence } from "framer-motion"
import type * as THREE from "three"
import { Card, CardContent } from "@/components/ui/card"

const skillsData = [
  {
    name: "C",
    category: "Programming",
    level: 95,
    color: "#005A9C",
    position: [3, 0, 0],
    description: "Strong foundation in embedded systems programming and firmware development.",
  },
  {
    name: "Embedded C",
    category: "Programming",
    level: 93,
    color: "#008000",
    position: [-3, 0, 0],
    description: "Embedded C programming for microcontrollers, sensor interfaces, and real-time systems.",
  },
  {
    name: "Python",
    category: "Programming",
    level: 90,
    color: "#3776AB",
    position: [0, 3, 0],
    description: "Python for automation, IoT, computer vision, and data processing.",
  },
  {
    name: "MySQL",
    category: "Programming",
    level: 84,
    color: "#4479A1",
    position: [0, -3, 0],
    description: "Database queries and data management for embedded and IoT applications.",
  },
  {
    name: "HTML & CSS",
    category: "Programming",
    level: 82,
    color: "#E34C26",
    position: [2.1, 2.1, 0],
    description: "Web interface design and styling for clean technical presentations.",
  },
  {
    name: "C#",
    category: "Programming",
    level: 80,
    color: "#239120",
    position: [-2.1, 2.1, 0],
    description: "C# development for system tools, automation, and desktop applications.",
  },
  {
    name: "Arduino",
    category: "Hardware Tools",
    level: 92,
    color: "#00979D",
    position: [-2.1, -2.1, 0],
    description: "Embedded hardware prototyping with Arduino platforms and sensor integration.",
  },
  {
    name: "Raspberry Pi",
    category: "Hardware Tools",
    level: 88,
    color: "#CC0000",
    position: [2.1, -2.1, 0],
    description: "Single-board computing for real-time IoT and vision-based applications.",
  },
  {
    name: "ESP32",
    category: "Hardware Tools",
    level: 88,
    color: "#6A5ACD",
    position: [3.2, 1.2, 0],
    description: "Wireless IoT development using ESP32 modules and sensor networks.",
  },
  {
    name: "CST Studio Suite",
    category: "Hardware Tools",
    level: 90,
    color: "#FF6B00",
    position: [-3.2, -1.2, 0],
    description: "RF and antenna simulation for advanced electromagnetic design.",
  },
  {
    name: "Power BI",
    category: "Data Visualization",
    level: 85,
    color: "#F2CC8F",
    position: [1.2, -3.2, 0],
    description: "Dashboard creation and analytics for data-driven decision making.",
  },
  {
    name: "Tableau",
    category: "Data Visualization",
    level: 83,
    color: "#E97627",
    position: [-1.2, 3.2, 0],
    description: "Interactive reporting and visual storytelling for technical data.",
  },
  {
    name: "Burp Suite",
    category: "Security Tools",
    level: 78,
    color: "#FF0000",
    position: [2.5, -1.8, 0],
    description: "Web security testing and vulnerability analysis for application safety.",
  },
  {
    name: "Canva",
    category: "Design Tools",
    level: 80,
    color: "#00C4CC",
    position: [-2.5, 1.8, 0],
    description: "Design creation for presentations, visuals, and technical communication.",
  },
  {
    name: "Adobe Photoshop",
    category: "Design Tools",
    level: 79,
    color: "#31A8FF",
    position: [0, 0, 3.2],
    description: "Image editing and graphic design for polished portfolio content.",
  },
  {
    name: "GitHub Copilot",
    category: "AI Tools",
    level: 86,
    color: "#24292F",
    position: [0, 0, -3.2],
    description: "AI-assisted development and code productivity with GitHub Copilot.",
  },
  {
    name: "ChatGPT",
    category: "AI Tools",
    level: 86,
    color: "#00B7FF",
    position: [2.8, 0.8, -0.8],
    description: "AI-driven research, prototyping, and technical writing support.",
  },
  {
    name: "Claude",
    category: "AI Tools",
    level: 82,
    color: "#4A5FFF",
    position: [-2.8, -0.8, 0.8],
    description: "Advanced AI assistance for ideation, planning, and debugging.",
  },
]

function SkillOrb({ skill, onClick, isHovered }: any) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2
      if (isHovered) {
        meshRef.current.scale.setScalar(1.1 + Math.sin(state.clock.elapsedTime * 2) * 0.05)
      } else {
        meshRef.current.scale.setScalar(1)
      }
    }
  })

  const size = (skill.level / 100) * 0.6 + 0.2

  return (
    <group position={skill.position}>
      <mesh
        ref={meshRef}
        onClick={onClick}
        onPointerOver={(e) => {
          e.stopPropagation()
          document.body.style.cursor = "pointer"
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto"
        }}
      >
        <sphereGeometry args={[size, 16, 16]} />
        <meshStandardMaterial
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={isHovered ? 0.2 : 0.05}
          transparent
          opacity={0.7}
        />
      </mesh>

      <Text position={[0, -size - 0.4, 0]} fontSize={0.2} color="white" anchorX="center" anchorY="middle">
        {skill.name}
      </Text>

      <Text position={[0, -size - 0.6, 0]} fontSize={0.12} color="#888" anchorX="center" anchorY="middle">
        {skill.level}%
      </Text>
    </group>
  )
}

// Fallback 2D skills grid
function FallbackSkillsGrid({ skills, onSkillClick }: any) {
  return (
    <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
      {skills.map((skill: any) => (
        <motion.div
          key={skill.name}
          whileHover={{ scale: 1.05 }}
          onClick={() => onSkillClick(skill)}
          className="cursor-pointer"
        >
          <Card className="glass-morphism border-white/20 hover:border-cyan-400/50 transition-all duration-300">
            <CardContent className="p-4 text-center">
              <div
                className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl font-bold"
                style={{ backgroundColor: skill.color + "20", color: skill.color }}
              >
                {skill.level}%
              </div>
              <h3 className="text-white font-semibold mb-1">{skill.name}</h3>
              <p className="text-white/60 text-sm">{skill.category}</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}

export default function SkillWheel() {
  const [hoveredSkill, setHoveredSkill] = useState<any>(null)
  const [selectedSkill, setSelectedSkill] = useState<any>(null)
  const [webglSupported, setWebglSupported] = useState(true)
  const [canvasError, setCanvasError] = useState(false)

  useEffect(() => {
    // Check WebGL support
    try {
      const canvas = document.createElement("canvas")
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
      if (!gl) {
        setWebglSupported(false)
      }
    } catch (e) {
      setWebglSupported(false)
    }
  }, [])

  const handleCanvasError = () => {
    setCanvasError(true)
    setWebglSupported(false)
  }

  return (
    <div className="relative w-full h-full">
      {webglSupported && !canvasError ? (
        <Canvas
          camera={{ position: [0, 0, 6], fov: 60 }}
          onError={handleCanvasError}
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: "high-performance",
          }}
          dpr={[1, 1.5]}
        >
          <ambientLight intensity={0.4} />
          <pointLight position={[5, 5, 5]} intensity={0.8} />
          <pointLight position={[-5, -5, -5]} intensity={0.4} color="#ff00ff" />

          {skillsData.map((skill) => (
            <SkillOrb
              key={skill.name}
              skill={skill}
              isHovered={hoveredSkill?.name === skill.name}
              onClick={() => setSelectedSkill(skill)}
            />
          ))}

          <OrbitControls enableZoom={true} enablePan={false} enableRotate={true} maxDistance={8} minDistance={4} />
        </Canvas>
      ) : (
        <FallbackSkillsGrid skills={skillsData} onSkillClick={setSelectedSkill} />
      )}

      {/* Skill Details */}
      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="absolute bottom-4 left-4 right-4 glass-morphism rounded-lg p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-white">{selectedSkill.name}</h3>
              <button onClick={() => setSelectedSkill(null)} className="text-white/60 hover:text-white">
                ✕
              </button>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <span className="px-3 py-1 bg-white/10 rounded-full text-sm text-white">{selectedSkill.category}</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-white/20 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${selectedSkill.level}%` }}
                    className="h-full bg-gradient-to-r from-cyan-400 to-purple-400"
                  />
                </div>
                <span className="text-white/80">{selectedSkill.level}%</span>
              </div>
            </div>

            <p className="text-white/70">{selectedSkill.description}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
