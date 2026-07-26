import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingActionButtons from "@/components/layout/FloatingActionButtons";
import Facilities from "@/components/sections/Facilities";
import { useSEO } from "@/lib/seo";

export default function FacilitiesPage() {
  useSEO({
    title: "Facilities & Amenities | SNR Function Hall, Vizag",
    description:
      "Explore the facilities at SNR Function Hall in Vizag: spacious hall, 16 AC guest rooms, basement & vehicle parking, stage decoration, sound system, power backup and more.",
    path: "/facilities",
  });

  return (
    <main className="min-h-screen bg-background font-sans">
      <Navbar />
      <div className="pt-20">
        <Facilities />
      </div>
      <Footer />
      <FloatingActionButtons />
    </main>
  );
}
