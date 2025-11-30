import { Hero } from "@/components/Hero";
import { Characters } from "@/components/Characters";
import { Themes } from "@/components/Themes";
import { CulturalContext } from "@/components/CulturalContext";
import { Quotes } from "@/components/Quotes";
import { Analysis } from "@/components/Analysis";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Characters />
      <Themes />
      <CulturalContext />
      <Quotes />
      <Analysis />
      <Footer />
    </div>
  );
};

export default Index;
