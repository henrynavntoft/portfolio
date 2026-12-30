"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

const GA_ID = "G-XB83SMWP2T";
const STORAGE_KEY = "analytics-consent";

type Consent = "granted" | "denied" | null;

const text = {
  en: {
    message: "May I use Google Analytics cookies to see how the site is used?",
    accept: "Accept",
    decline: "Decline",
    settings: "Cookies",
  },
  da: {
    message: "Må jeg bruge Google Analytics-cookies til at se, hvordan siden bruges?",
    accept: "Accepter",
    decline: "Afvis",
    settings: "Cookies",
  },
};

function removeAnalyticsCookies() {
  const domains = ["", "; domain=.henrynavntoft.dk"];
  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0].trim();
    if (!name.startsWith("_ga")) return;
    domains.forEach((domain) => {
      document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
    });
  });
}

export default function GoogleAnalytics() {
  const { language } = useLanguage();
  const [consent, setConsent] = useState<Consent>(null);
  const [open, setOpen] = useState(false);
  const t = text[language === "da" ? "da" : "en"];

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {}
    if (stored === "granted" || stored === "denied") setConsent(stored);
    else setOpen(true);
  }, []);

  function choose(value: "granted" | "denied") {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {}
    setOpen(false);
    setConsent(value);
    if (value === "denied" && consent === "granted") {
      removeAnalyticsCookies();
      window.location.reload();
    }
  }

  return (
    <>
      {consent === "granted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
          </Script>
        </>
      )}

      {open ? (
        <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-md rounded-lg border bg-background p-4 text-sm text-foreground shadow-lg">
          <p>{t.message}</p>
          <div className="mt-3 flex gap-2">
            <button type="button" onClick={() => choose("granted")} className="flex-1 rounded-md border px-3 py-2 hover:bg-muted">
              {t.accept}
            </button>
            <button type="button" onClick={() => choose("denied")} className="flex-1 rounded-md border px-3 py-2 hover:bg-muted">
              {t.decline}
            </button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="fixed bottom-2 left-2 z-40 text-xs text-muted-foreground underline">
          {t.settings}
        </button>
      )}
    </>
  );
}
