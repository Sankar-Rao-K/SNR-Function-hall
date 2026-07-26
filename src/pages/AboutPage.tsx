import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingActionButtons from "@/components/layout/FloatingActionButtons";
import About from "@/components/sections/About";
import Testimonials from "@/components/sections/Testimonials";
import { useSEO } from "@/lib/seo";

export default function AboutPage() {
  useSEO({
    title: "About Us | SNR Function Hall & Guest Rooms, Vizag",
    description:
      "Learn about SNR Function Hall and Guest Rooms — a trusted wedding and function hall in Simhachalam, Visakhapatnam (Vizag) rated 4.0 stars by 2,100+ families.",
    path: "/about",
  });

  return (
    <main className="min-h-screen bg-background font-sans">
      <Navbar />
      <div className="pt-20">
        <About />
        <Testimonials />
      </div>
      <Footer />
      <FloatingActionButtons />
    </main>
  );
}
