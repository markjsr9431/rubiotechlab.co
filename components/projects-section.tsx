"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { translations } from "@/lib/translations"

interface ProjectsSectionProps {
  language: string
}

export function ProjectsSection({ language }: ProjectsSectionProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const t = translations[language as keyof typeof translations]

  const projects = [
    {
      title: t.projects.items.techcheck.title,
      description: t.projects.items.techcheck.description,
      href: "https://techcheckpc.vercel.app/",
      icon: "/projects/techcheckpc.png",
    },
    {
      title: t.projects.items.kit.title,
      description: t.projects.items.kit.description,
      href: "https://kitdeemergencia.vercel.app/",
      icon: "/projects/kitdeemergencia.png",
    },
    {
      title: t.projects.items.coach.title,
      description: t.projects.items.coach.description,
      href: "https://coach-piperubio.vercel.app/",
      icon: "/projects/coach-piperubio.png",
    },
    {
      title: t.projects.items.sleep.title,
      description: t.projects.items.sleep.description,
      href: "https://calculatordream.vercel.app/",
      icon: "/projects/calculatordream.svg",
    },
    {
      title: t.projects.items.wedding.title,
      description: t.projects.items.wedding.description,
      href: "https://invitation-boda.vercel.app/",
      icon: "/projects/invitation-boda.svg",
    },
  ]

  return (
    <section ref={ref} className="py-20 px-4 bg-gray-50 dark:bg-black/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-600">
            {t.projects.title}
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">{t.projects.subtitle}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.href}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.2 } }}
              className="bg-white/90 dark:bg-black/30 backdrop-blur-sm rounded-xl border border-gray-200 dark:border-cyan-950/50 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden shadow-lg"
            >
              <div className="p-6">
                <div className="w-14 h-14 rounded-lg mb-4 overflow-hidden bg-black/5 dark:bg-white/5 border border-gray-200 dark:border-cyan-950/50 flex items-center justify-center">
                  <Image
                    src={project.icon}
                    alt={project.title}
                    width={56}
                    height={56}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">{project.description}</p>
                <Link
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-medium text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
                >
                  {t.projects.visit}
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
