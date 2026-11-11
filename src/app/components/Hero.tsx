"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { useLanguage } from "@/contexts/LanguageContext"

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-8 px-6 pb-6 pt-12 lg:grid-cols-2 lg:gap-16 lg:pb-8 lg:pt-20">
      <motion.figure
        className="overflow-hidden rounded-2xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Image
          src="/henry.jpg"
          alt="Henry Navntoft"
          width={1600}
          height={1060}
          priority
          className="h-auto w-full object-cover"
          sizes="(min-width: 1024px) 520px, 100vw"
        />
      </motion.figure>

      <motion.div
        className="text-left"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {t("hero.subtitle")}
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          {t("hero.title")}
        </h1>
      </motion.div>
    </section>
  )
}
