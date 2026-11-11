import ProjectsSection from "./components/ProjectSection";
import SkillsSection from "./components/SkillsSection";
import AboutSection from "./components/AboutSection";
import Hero from "./components/Hero";
import Contact from "./components/Contact";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Henry Navntoft | Full Stack Developer in Copenhagen",
  description: "Portfolio of Henry Navntoft, a full stack developer in Copenhagen. Work in Shopify, WordPress, React, and Next.js.",
  alternates: {
    canonical: "https://www.henrynavntoft.dk/",
  },
};

export default function Home() {
  return (
    <>
      {/* Structured Data for Portfolio/Website */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'ProfilePage',
                '@id': 'https://www.henrynavntoft.dk/#profile',
                url: 'https://www.henrynavntoft.dk/',
                name: 'Henry Navntoft',
                mainEntity: { '@id': 'https://www.henrynavntoft.dk/#person' },
              },
              {
                '@type': 'Person',
                '@id': 'https://www.henrynavntoft.dk/#person',
                name: 'Henry Navntoft',
                url: 'https://www.henrynavntoft.dk/',
                image: 'https://www.henrynavntoft.dk/henry.jpg',
                jobTitle: 'Full Stack Developer',
                description:
                  'Full stack developer in Copenhagen. Portfolio of work in Shopify, WordPress, React, and Next.js.',
                email: 'mailto:henrylnavntoft@gmail.com',
                telephone: '+4551982345',
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: 'Copenhagen',
                  addressCountry: 'DK',
                },
                sameAs: [
                  'https://globus-dev.com',
                  'https://www.linkedin.com/in/henry-lundberg-navntoft/',
                  'https://github.com/henrynavntoft',
                ],
                knowsAbout: [
                  'Shopify',
                  'WordPress',
                  'React',
                  'Next.js',
                  'Web development',
                ],
              },
            ],
          }),
        }}
      />
      
      <div>
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <Contact />
      </div>
    </>
  );
}
