import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingActionButtons from "@/components/layout/FloatingActionButtons";
import Gallery from "@/components/sections/Gallery";
import { useSEO } from "@/lib/seo";

export default function GalleryPage() {
  useSEO({
    title: "Photo Gallery | SNR Function Hall, Vizag",
    description:
      "Browse photos of SNR Function Hall & Guest Rooms in Simhachalam, Visakhapatnam — wedding decor, dining hall, guest rooms and event setups.",
    path: "/gallery",
  });

  return (
    <main className="min-h-screen bg-background font-sans">
      <Navbar />
      <div className="pt-20">
        <Gallery />
      </div>
      <Footer />
      <FloatingActionButtons />
    </main>
  );
}
