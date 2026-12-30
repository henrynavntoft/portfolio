"use client";

import { useLanguage } from "@/contexts/LanguageContext";

const content = {
  en: {
    title: "Privacy",
    sections: [
      ["Who is responsible", "Henry Navntoft, CVR 41972386, henrylnavntoft@gmail.com."],
      ["Contact form", "Your name, email, subject and message are sent to my inbox through Resend. I use them only to answer you, on the basis of my legitimate interest in replying."],
      ["Statistics", "Google Analytics is loaded only if you accept it, and sets cookies. You can change your choice with the Cookies link in the bottom left corner. Vercel Analytics and Speed Insights measure visits and performance without cookies."],
      ["Hosting and providers", "The site is hosted by Vercel. Vercel, Resend and Google may process data outside the EU."],
      ["Stored in your browser", "Your choice of language, theme and cookie consent."],
      ["Your rights", "You can ask to see, correct or delete your data by writing to me. You can also complain to the Danish Data Protection Agency (datatilsynet.dk)."],
    ],
  },
  da: {
    title: "Privatliv",
    sections: [
      ["Dataansvarlig", "Henry Navntoft, CVR 41972386, henrylnavntoft@gmail.com."],
      ["Kontaktformular", "Dit navn, din e-mail, emne og besked sendes til min indbakke via Resend. Jeg bruger dem kun til at svare dig, på baggrund af min legitime interesse i at kunne svare."],
      ["Statistik", "Google Analytics indlæses kun, hvis du accepterer, og sætter cookies. Du kan ændre dit valg via linket Cookies nederst til venstre. Vercel Analytics og Speed Insights måler besøg og hastighed uden cookies."],
      ["Hosting og leverandører", "Siden hostes hos Vercel. Vercel, Resend og Google kan behandle data uden for EU."],
      ["Gemt i din browser", "Dit valg af sprog, tema og cookiesamtykke."],
      ["Dine rettigheder", "Du kan bede om indsigt, rettelse eller sletning ved at skrive til mig. Du kan også klage til Datatilsynet (datatilsynet.dk)."],
    ],
  },
};

export default function PrivacyContent() {
  const { language } = useLanguage();
  const page = content[language === "da" ? "da" : "en"];

  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-medium text-foreground">{page.title}</h1>
      {page.sections.map(([heading, body]) => (
        <div key={heading} className="mt-8">
          <h2 className="font-medium text-foreground">{heading}</h2>
          <p className="mt-2 text-muted-foreground">{body}</p>
        </div>
      ))}
    </section>
  );
}
