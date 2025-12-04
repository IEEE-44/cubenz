import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { StatsBar } from "@/components/StatsBar";
import { WhyInvest } from "@/components/WhyInvest";
import { GovernmentSupport } from "@/components/GovernmentSupport";
import { Manufacturing } from "@/components/Manufacturing";
import { Products } from "@/components/Products";
import { Partners } from "@/components/Partners";
import { Traction } from "@/components/Traction";
import { CompetitiveEdge } from "@/components/CompetitiveEdge";
import { Investment } from "@/components/Investment";
import { News } from "@/components/News";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <WhyInvest />
        <GovernmentSupport />
        <Manufacturing />
        <Products />
        <Partners />
        <Traction />
        <CompetitiveEdge />
        <Investment />
        <News />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
