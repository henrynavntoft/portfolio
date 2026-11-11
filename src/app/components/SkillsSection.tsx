"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";

export default function SkillsSection() {
  const { t } = useLanguage();
  
  const skills = [
    "JavaScript",
    "React", 
    "Next.js",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "WordPress",
    "Shopify",
    "Node.js",
    "Git",
    "GitHub",
    "Figma",
    "UI/UX Design",
    "Responsive Design",
    "E-commerce Development",
    "Custom Development"
  ];

  return (
    <article id="skills" className="scroll-mt-28 mx-auto max-w-6xl px-6 py-16 lg:py-24">
      <motion.div
        className="mb-8 text-left"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">{t('skills.title')}</h2>
        <p className="mt-4 text-2xl font-medium text-foreground sm:text-3xl">
          {t('skills.subtitle')}
        </p>
      </motion.div>

      <motion.div
        className="flex flex-wrap justify-start gap-2"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
      >
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 0.4, 
              delay: 0.3 + index * 0.05,
              type: "spring",
              stiffness: 100
            }}
            viewport={{ once: true }}
          >
            <Badge
              variant="secondary"
              className="px-4 py-2 text-sm font-medium bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors cursor-default"
            >
              {skill}
            </Badge>
          </motion.div>
        ))}
      </motion.div>
    </article>
  );
} 