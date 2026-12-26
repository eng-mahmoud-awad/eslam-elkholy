import CatalogClient from "@/components/CatalogClient";
import ClientPhotosSection from "@/components/ClientPhotosSection";
import ClientReviewsSection from "@/components/ClientReviewsSection";
import ContactSection from "@/components/ContactSection";
import EditorialAbout from "@/components/EditorialAbout";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSlideshow from "@/components/HeroSlideshow";
import ShowcaseMarquee from "@/components/ShowcaseMarquee";
import { getCatalog } from "@/lib/catalog";
import { getSocialProof } from "@/lib/social";

export const revalidate = 3600;

export default async function Home() {
  const [{ categories, products }, { clientPhotos, clientReviews }] = await Promise.all([
    getCatalog(),
    getSocialProof(),
  ]);

  return (
    <div className="min-h-screen bg-background text-alabaster">
      <Header categories={categories} />

      <main>
        <HeroSlideshow />
        <CatalogClient categories={categories} products={products} />
        <ShowcaseMarquee products={products} />
        <EditorialAbout />
        <ClientPhotosSection photos={clientPhotos} />
        <ClientReviewsSection reviews={clientReviews} />
        <ContactSection />
      </main>

      <Footer categories={categories} />
    </div>
  );
}
