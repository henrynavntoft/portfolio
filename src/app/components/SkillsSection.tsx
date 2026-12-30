"use client";

import { useLanguage } from "@/contexts/LanguageContext";

const skills = "JavaScript, React, Next.js, Node.js, HTML, CSS, Tailwind CSS, WordPress, Shopify, Git, GitHub, Figma";

export default function SkillsSection() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="scroll-mt-28 mx-auto max-w-6xl px-6 py-12">
      <h2 className="text-2xl font-semibold text-foreground">{t('skills.title')}</h2>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">{skills}</p>
    </section>
  );
}
