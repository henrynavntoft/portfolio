"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ProjectsSection() {
  const { t } = useLanguage();
  
  const projects = [
    {
      name: "Caroline Vang",
      descriptionKey: "carolinevang",
      link: "https://www.carolinevang.com/",
      screenshot: "/carolinevang.png",
    },
    {
      name: "Inner Studio",
      descriptionKey: "innerstudio",
      link: "https://innerstudio.dk",
      screenshot: "/innerstudio.png",
    },
    {
      name: "ChiCura",
      descriptionKey: "chicura",
      link: "https://chicura.dk/",
      screenshot: "/chicura.png",
    },
    {
      name: "Smart Breadcrumbs",
      descriptionKey: "breadcrumbs",
      link: "https://apps.shopify.com/smart-breadcrumbs",
      screenshot: "/smart-breadcrumbs.png",
    },
    {
      name: "Smart Product Accessories",
      descriptionKey: "accessories",
      link: "https://apps.shopify.com/smart-product-accessories",
      screenshot: "/smart-product-accessories.png",
    },
    {
      name: "AppDeck",
      descriptionKey: "appdeck",
      link: "https://www.appdeck.xyz/",
      screenshot: "/appdeck.png",
    },
    {
      name: "Toptronic",
      descriptionKey: "toptronic",
      link: "https://toptronic.dk/",
      screenshot: "/toptronic.png",
    },
    {
      name: "Rose Holm",
      descriptionKey: "rose",
      link: "https://www.roseholm.dk",
      screenshot: "/rose.png",
    }
  ];

  return (
    <article id="projects" className="scroll-mt-28 mx-auto max-w-6xl px-6 py-16 lg:py-24">
      <motion.div
        className="mb-10 text-left"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">{t('projects.title')}</h2>
        <p className="mt-4 text-2xl font-medium text-foreground sm:text-3xl">
          {t('projects.subtitle')}
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 grid-cols-1 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="flex flex-col items-start gap-2 py-4 text-left"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-lg">
              <Image
                src={project.screenshot}
                alt={`${project.name} screenshot`}
                fill
                sizes="(min-width: 640px) 480px, 100vw"
                className="object-cover object-top"
              />
            </div>
            <div className="flex w-full flex-col items-start gap-2">
              <h4 className="text-xl font-bold">{project.name}</h4>
              <p className="mb-4 font-light text-muted-foreground">
                {t(`projects.descriptions.${project.descriptionKey}`)}
              </p>
              <Button variant="outline" asChild> 
                <Link href={project.link} target="_blank">
                  {t('projects.viewProject')}
                </Link>
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </article>
  );
}