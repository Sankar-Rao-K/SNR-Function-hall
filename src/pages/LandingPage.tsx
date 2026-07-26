import Navbar from "@/components/layout/Navbar";
import FloatingActionButtons from "@/components/layout/FloatingActionButtons";
import Footer from "@/components/layout/Footer";
import { useSEO, useJsonLd } from "@/lib/seo";
import { FAQS } from "@/data/faqs";

// Sections
import Hero from "@/components/sections/Hero";
import Events from "@/components/sections/Events";
import GuestRooms from "@/components/sections/GuestRooms";
import Packages from "@/components/sections/Packages";
import FAQ from "@/components/sections/FAQ";
import BookingForm from "@/components/sections/BookingForm";
import Contact from "@/components/sections/Contact";

export default function LandingPage() {
  useSEO({
    title: "Function Hall in Vizag | SNR Function Hall & Guest Rooms, Simhachalam",
    description:
      "SNR Function Hall & Guest Rooms is a top-rated function hall in Vizag (Simhachalam, Visakhapatnam) for weddings, receptions & celebrations. 700-800 dining capacity, 16 AC guest rooms, basement parking. Book now.",
    path: "/",
  });

  useJsonLd("ld-faq", {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  });

  return (
    <main className="min-h-screen bg-background font-sans selection:bg-primary/30 selection:text-foreground">
      <Navbar />

      <Hero />
      <Events />
      <GuestRooms />
      <Packages />
      <FAQ />
      <BookingForm />
      <Contact />

      <Footer />
      <FloatingActionButtons />
    </main>
  );
}
