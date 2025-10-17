import { useState } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import WaitingListModal from "@/components/WaitingListModal";

const Index = () => {
  const [waitingListOpen, setWaitingListOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navigation 
        onOpenWaitingList={() => setWaitingListOpen(true)}
      />
      
      <Hero />
      
      <HowItWorks />
      
      <Features />
      
      <WaitingListModal 
        open={waitingListOpen} 
        onOpenChange={setWaitingListOpen}
      />
    </div>
  );
};

export default Index;
