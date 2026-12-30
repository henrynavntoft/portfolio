"use client"

import { useLanguage } from "@/contexts/LanguageContext"

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="mx-auto max-w-6xl px-6 pb-6 pt-16 lg:pt-28">
      <h1 className="text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">
        {t("hero.title")}
      </h1>
      <p className="mt-4 text-xl text-muted-foreground">{t("hero.subtitle")}</p>
    </section>
  )
}
