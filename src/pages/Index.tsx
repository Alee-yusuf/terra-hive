import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import PhilosophySection from "@/components/PhilosophySection";
import BestsellersSection from "@/components/BestsellersSection";
import IngredientSpotlight from "@/components/IngredientSpotlight";
import JournalSection from "@/components/JournalSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <Header />
      <main className="pt-24 md:pt-28">
        <HeroSection />
        <PhilosophySection />
        <BestsellersSection />
        <IngredientSpotlight />
        <JournalSection />
      </main>
      <FooterSection />
    </div>
  );
};

export default Index;
