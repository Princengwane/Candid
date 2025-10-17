import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Download, CheckCircle } from "lucide-react";
import { toast } from "sonner";

interface OrderModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  results: CalculationResults | null;
}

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

const OrderModal = ({ open, onOpenChange, results }: OrderModalProps) => {
  if (!results) return null;

  const handleDownloadQuote = () => {
    toast.success("Quotation downloaded! (PDF generation coming soon)");
    // In production, this would generate and download a PDF
  };

  const handleConfirmOrder = () => {
    toast.success("Order confirmed! We'll be in touch soon.");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-2 border-primary sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-serif text-primary flex items-center gap-2">
            <CheckCircle className="h-8 w-8" />
            Order Summary
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Review your candle production quotation
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-6">
          <div className="bg-primary/10 rounded-lg p-4">
            <h3 className="font-semibold text-primary mb-2">Batch Details</h3>
            <p className="text-foreground">Quantity: <span className="font-bold">{results.quantity} candles</span></p>
            <p className="text-foreground">Profit Margin: <span className="font-bold">{results.profitMargin}%</span></p>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-xl text-primary">Itemized Breakdown</h3>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center py-2">
                <span className="text-muted-foreground">Wax</span>
                <span className="font-semibold text-foreground">R {results.waxCost.toFixed(2)}</span>
              </div>
              <Separator className="bg-primary/20" />
              
              <div className="flex justify-between items-center py-2">
                <span className="text-muted-foreground">Fragrance</span>
                <span className="font-semibold text-foreground">R {results.fragranceCost.toFixed(2)}</span>
              </div>
              <Separator className="bg-primary/20" />
              
              <div className="flex justify-between items-center py-2">
                <span className="text-muted-foreground">Containers</span>
                <span className="font-semibold text-foreground">R {results.containerCost.toFixed(2)}</span>
              </div>
              <Separator className="bg-primary/20" />
              
              <div className="flex justify-between items-center py-2">
                <span className="text-muted-foreground">Wicks</span>
                <span className="font-semibold text-foreground">R {results.wickCost.toFixed(2)}</span>
              </div>
              <Separator className="bg-primary/20" />
              
              <div className="flex justify-between items-center py-2">
                <span className="text-muted-foreground">Labels</span>
                <span className="font-semibold text-foreground">R {results.labelCost.toFixed(2)}</span>
              </div>
            </div>

            <Separator className="bg-primary my-4" />

            <div className="space-y-3 bg-gradient-to-r from-primary/20 to-primary/10 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-foreground">Subtotal (Materials)</span>
                <span className="text-xl font-bold text-primary">R {results.totalMaterialCost.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-foreground">Suggested Price/Unit</span>
                <span className="text-xl font-bold text-primary">R {results.suggestedPrice.toFixed(2)}</span>
              </div>
              
              <Separator className="bg-primary/30" />
              
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-foreground">Total Revenue</span>
                <span className="text-2xl font-bold text-primary">R {results.totalRevenue.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-foreground">Expected Profit</span>
                <span className="text-xl font-bold text-primary">R {results.totalProfit.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              onClick={handleDownloadQuote}
              variant="outline"
              className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Quote
            </Button>
            <Button
              onClick={handleConfirmOrder}
              className="flex-1 bg-primary hover:bg-secondary text-primary-foreground font-semibold shadow-[var(--shadow-gold)] hover:scale-105 transition-all"
            >
              Confirm Order
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OrderModal;
