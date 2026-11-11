"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const paragraphKeys = ["about.p1", "about.p2", "about.p3", "about.p4"] as const;

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="scroll-mt-28 mx-auto max-w-6xl px-6 py-16 lg:py-24">
      <motion.div
        className="text-left"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {t("about.title")}
        </h2>
        <p className="mt-4 text-2xl font-medium leading-snug text-foreground sm:text-3xl">
          {t("hero.description")}
        </p>
        <p className="mt-3 text-base text-muted-foreground">{t("hero.specialization")}</p>
      </motion.div>

      <div className="mt-10 space-y-4 text-left text-base leading-7 text-muted-foreground">
        {paragraphKeys.map((key) =>
          key === "about.p1" ? (
            <p key={key}>
              {t(key).split("GLOBUS")[0]}
              <Link
                href="https://globus-dev.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline underline-offset-4 hover:text-primary"
              >
                GLOBUS
              </Link>
              {t(key).split("GLOBUS")[1]}
            </p>
          ) : (
            <p key={key}>{t(key)}</p>
          )
        )}
        <p>
          {t("about.p9a")}{" "}
          <Link href="/#projects" className="text-foreground underline underline-offset-4 hover:text-primary">
            {t("about.projectsLink")}
          </Link>{" "}
          {t("about.p9b")}{" "}
          <Link href="/#contact" className="text-foreground underline underline-offset-4 hover:text-primary">
            {t("about.contactLink")}
          </Link>
          {t("about.p9c")}
        </p>
      </div>
    </section>
  );
}
