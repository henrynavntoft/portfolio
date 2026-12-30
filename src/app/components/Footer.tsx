"use client";

import { Github, Linkedin, Mail, Phone, Building2, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t, language } = useLanguage();

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/henry-lundberg-navntoft/",
      icon: Linkedin,
    },
    {
      name: "GitHub", 
      href: "https://github.com/henrynavntoft",
      icon: Github,
    },
    {
      name: "GLOBUS",
      href: "https://globus-dev.com",
      icon: Globe,
    },
  ];

  const shareUrl = "https://www.henrynavntoft.dk/";
  const shareLinks = [
    {
      name: t("footer.shareLinkedIn"),
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: t("footer.shareFacebook"),
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    },
    {
      name: t("footer.shareX"),
      href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent("Henry Navntoft | Full Stack Developer in Copenhagen")}`,
    },
  ];

  const contactInfo = [
    {
      icon: Mail,
      label: t('footer.email'),
      value: "henrylnavntoft@gmail.com",
      href: "mailto:henrylnavntoft@gmail.com",
    },
    {
      icon: Phone,
      label: t('footer.phone'),
      value: "+45 51982345",
      href: "tel:+4551982345",
    },
    {
      icon: Building2,
      label: "CVR",
      value: "CVR: 41972386",
      href: null,
    },
  ];

  return (
    <footer className="border-t bg-background pt-5 lg:pt-10">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {/* Contact Information */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground mb-3">{t('footer.contactInfo')}</h3>
            {contactInfo.map((contact) => (
              <div key={contact.label} className="flex items-center gap-2">
                <contact.icon className="h-4 w-4 text-primary" />
                {contact.href ? (
                  <Link
                    href={contact.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {contact.value}
                  </Link>
                ) : (
                  <span className="text-sm text-muted-foreground">{contact.value}</span>
                )}
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground mb-3">{t('footer.connectWith')}</h3>
            <div className="flex flex-col gap-2">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                  aria-label={social.name}
                >
                  <social.icon className="h-4 w-4" />
                  {social.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Copyright and sharing */}
          <div className="md:text-right">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Henry Navntoft
            </p>
            <Link href="/privacy" className="text-xs text-muted-foreground underline hover:text-primary">
              {language === "en" ? "Privacy" : "Privatliv"}
            </Link>
            <p className="text-xs text-muted-foreground/80 mt-1">
              {t('footer.allRightsReserved')}
            </p>
            <div className="mt-4">
              <h3 className="text-sm font-semibold text-foreground mb-3">{t('footer.share')}</h3>
              <div className="flex flex-col gap-2 md:items-end">
                {shareLinks.map((share) => (
                  <Link
                    key={share.name}
                    href={share.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                  >
                    {share.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
} 