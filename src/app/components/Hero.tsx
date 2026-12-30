"use client"

import { useLanguage } from "@/contexts/LanguageContext"

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="mx-auto max-w-6xl px-6 pb-6 pt-16 lg:pt-28">
      <h1 className="text-5xl font-bold text-foreground sm:text-7xl lg:text-8xl">
        {t("hero.title")}
      </h1>
      <p className="mt-4 text-3xl text-foreground sm:text-4xl">{t("hero.subtitle")}</p>
    </section>
  )
}
