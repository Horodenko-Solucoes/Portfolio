import { BriefingHero } from "@/components/briefing-hero";
import { Contact } from "@/components/contact";
import { DotBackdrop } from "@/components/dot-backdrop";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Footer, WhatsAppFloat } from "@/components/footer";
import { Header } from "@/components/header";
import { About, Faq, Projects, Services, StackMarquee, Steps } from "@/components/sections";
import { faq, services, site } from "@/config/site";

const ids = {
  website: `${site.url}/#website`,
  business: `${site.url}/#empresa`,
  person: `${site.url}/#leonardo`,
};

const profiles = [site.contact.instagram, site.contact.linkedin, site.contact.github];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": ids.website,
      url: site.url,
      name: site.brand,
      alternateName: [...site.brandAlternates],
      inLanguage: "pt-BR",
      publisher: { "@id": ids.business },
    },
    {
      "@type": "Person",
      "@id": ids.person,
      name: site.owner,
      alternateName: "Leonardo Horodenko",
      givenName: "Leonardo",
      familyName: "Horodenko Ferreira",
      jobTitle: site.role,
      url: site.url,
      email: site.contact.email,
      worksFor: { "@id": ids.business },
      sameAs: profiles,
    },
    {
      "@type": "ProfessionalService",
      "@id": ids.business,
      name: site.brand,
      alternateName: [...site.brandAlternates],
      url: site.url,
      logo: `${site.url}/icon.svg`,
      image: `${site.url}/opengraph-image`,
      description: site.description,
      email: site.contact.email,
      telephone: `+${site.contact.whatsapp}`,
      areaServed: "BR",
      founder: { "@id": ids.person },
      sameAs: profiles,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.summary },
        })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-[60] rounded-full bg-signal px-5 py-2.5 font-semibold text-black focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Pular para o conteúdo
      </a>
      <SmoothScroll />
      <DotBackdrop />
      <Header />
      <main id="conteudo">
        <BriefingHero />
        <StackMarquee />
        <Services />
        <Projects />
        <Steps />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
