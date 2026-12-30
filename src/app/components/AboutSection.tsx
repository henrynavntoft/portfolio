"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

const paragraphKeys = ["about.p1", "about.p2", "about.p4"] as const;

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="scroll-mt-28 mx-auto max-w-6xl px-6 py-12">
      <h2 className="text-2xl font-semibold text-foreground">{t("about.title")}</h2>

      <div className="mt-4 max-w-2xl space-y-4 text-left text-base leading-7 text-muted-foreground">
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
      </div>
    </section>
  );
}
