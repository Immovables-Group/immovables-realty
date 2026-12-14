"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import StructuredData from "@/components/StructuredData";
import AnnouncementBanner from "@/components/AnnouncementBanner";
import MobileBottomNav from "@/components/MobileBottomNav";
import MobileFAB from "@/components/MobileFAB";
import ExperienceHero from "@/components/experience/ExperienceHero";
import CapitalRaise from "@/components/experience/CapitalRaise";
import OpportunityShowcase from "@/components/experience/OpportunityShowcase";
import CashbackExperience from "@/components/experience/CashbackExperience";
import PropertyDiscovery from "@/components/experience/PropertyDiscovery";
import MarketIntelligence from "@/components/experience/MarketIntelligence";
import StartJourney from "@/components/experience/StartJourney";
import type { Estate, Testimonial } from "@/sanity/lib/sanity-data";
import type { Property } from "@/data/properties";
import type { BlogPost } from "@/data/blogPosts";

interface HomePageProps {
  estates?: Estate[];
  testimonials?: Testimonial[];
  properties?: Property[];
  posts?: BlogPost[];
}

/**
 * Homepage: seven connected experiences.
 * Content map (old section -> new home) is in docs/redesign/03-content-map.md.
 */
export default function HomePage({ estates, testimonials, properties, posts }: HomePageProps) {
  return (
    <main className="min-h-screen bg-brand-ink">
      <StructuredData />
      <AnnouncementBanner />
      <Navbar />

      <ExperienceHero />
      <CapitalRaise />
      <OpportunityShowcase estates={estates} />
      <CashbackExperience />
      <PropertyDiscovery properties={properties} />
      <MarketIntelligence posts={posts} testimonials={testimonials} />
      <StartJourney />

      <Footer />

      <div className="hidden md:block">
        <WhatsAppButton />
      </div>
      <MobileFAB />
      <MobileBottomNav />
    </main>
  );
}
