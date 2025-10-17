import { useState } from "react";
import Navigation from "@/components/Navigation";
import Calculator from "@/components/Calculator";
import OrderModal from "@/components/OrderModal";
import WaitingListModal from "@/components/WaitingListModal";

interface CalculationResults {
  quantity: number;
  waxCost: number;
  fragranceCost: number;
  containerCost: number;
  wickCost: number;
  labelCost: number;
  totalMaterialCost: number;
  profitMargin: number;
  suggestedPrice: number;
  totalRevenue: number;
  totalProfit: number;
}

const CalculatorPage = () => {
  const [waitingListOpen, setWaitingListOpen] = useState(false);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [orderResults, setOrderResults] = useState<CalculationResults | null>(null);

  const handleCreateOrder = (results: CalculationResults) => {
    setOrderResults(results);
    setOrderModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation 
        onOpenWaitingList={() => setWaitingListOpen(true)}
      />
      
      <Calculator onCreateOrder={handleCreateOrder} />
      
      <WaitingListModal 
        open={waitingListOpen} 
        onOpenChange={setWaitingListOpen}
      />
      
      <OrderModal 
        open={orderModalOpen}
        onOpenChange={setOrderModalOpen}
        results={orderResults}
      />
    </div>
  );
};

export default CalculatorPage;
