"use client";

import Link from "next/link";
import Image from "next/image";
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
    <section id="projects" className="scroll-mt-28 mx-auto max-w-6xl px-6 py-12">
      <h2 className="mb-8 text-2xl font-semibold text-foreground">{t('projects.title')}</h2>

      <div className="grid sm:grid-cols-2 grid-cols-1 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="flex flex-col items-start gap-2 py-4 text-left">
            <div className="relative mb-4 aspect-video w-full overflow-hidden rounded-sm">
              <Image
                src={project.screenshot}
                alt={`${project.name} screenshot`}
                fill
                sizes="(min-width: 640px) 480px, 100vw"
                className="object-cover object-top"
              />
            </div>
            <div className="flex w-full flex-col items-start gap-2">
              <h3 className="text-xl font-semibold">{project.name}</h3>
              <p className="text-muted-foreground">
                {t(`projects.descriptions.${project.descriptionKey}`)}
              </p>
              <Link href={project.link} target="_blank" rel="noopener noreferrer" className="text-foreground underline underline-offset-4 hover:text-primary">
                {t('projects.viewProject')}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}