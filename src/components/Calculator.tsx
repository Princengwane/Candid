import { useState } from "react";
import { Calculator as CalcIcon, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

interface CalculatorProps {
  onCreateOrder: (results: CalculationResults) => void;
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

const Calculator = ({ onCreateOrder }: CalculatorProps) => {
  const [quantity, setQuantity] = useState<number>(2);
  const [sizingMethod, setSizingMethod] = useState<string>("volume");
  const [containerVolume, setContainerVolume] = useState<number>(50);
  const [volumeUnit, setVolumeUnit] = useState<string>("ml");
  const [fragranceLoad, setFragranceLoad] = useState<number>(10);
  const [waxPrice, setWaxPrice] = useState<number>(90);
  const [fragrancePrice, setFragrancePrice] = useState<number>(390);
  const [containerPrice, setContainerPrice] = useState<number>(16.50);
  const [wickPrice, setWickPrice] = useState<number>(2.80);
  const [labelPrice, setLabelPrice] = useState<number>(3.75);
  const [profitMargin, setProfitMargin] = useState<number[]>([0]);
  const [location, setLocation] = useState<string>("");

  const detectLocation = () => {
    if ("geolocation" in navigator) {
      toast.loading("Detecting your location...");
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation(`${latitude.toFixed(2)}, ${longitude.toFixed(2)}`);
          toast.success("Location detected successfully!");
        },
        (error) => {
          toast.error("Unable to detect location. Please enter manually.");
          console.error("Geolocation error:", error);
        }
      );
    } else {
      toast.error("Geolocation is not supported by your browser");
    }
  };

  const calculateCosts = () => {
    // Convert volume to ml first
    let volumeInMl = containerVolume;
    if (volumeUnit === "L") volumeInMl = containerVolume * 1000;
    
    // Wax calculation: 90% of container volume (0.9g per ml density)
    const waxNeededGrams = volumeInMl * 0.9;
    const waxNeededKg = waxNeededGrams / 1000;
    const waxCostPerCandle = waxNeededKg * waxPrice;
    
    // Fragrance calculation
    const fragranceNeededGrams = waxNeededGrams * (fragranceLoad / 100);
    const fragranceNeededKg = fragranceNeededGrams / 1000;
    const fragranceCostPerCandle = fragranceNeededKg * fragrancePrice;
    
    // Total material cost per candle
    const materialCostPerCandle = 
      waxCostPerCandle + 
      fragranceCostPerCandle + 
      containerPrice + 
      wickPrice + 
      labelPrice;
    
    // Batch totals
    const totalWaxGrams = waxNeededGrams * quantity;
    const totalFragranceGrams = fragranceNeededGrams * quantity;
    const totalMaterialCost = materialCostPerCandle * quantity;
    
    // Pricing with profit margin
    const suggestedPricePerCandle = profitMargin[0] === 0 
      ? materialCostPerCandle 
      : materialCostPerCandle / (1 - profitMargin[0] / 100);
    const totalRevenue = suggestedPricePerCandle * quantity;
    const totalProfit = totalRevenue - totalMaterialCost;
    const profitPerCandle = totalProfit / quantity;

    return {
      waxNeededGrams,
      fragranceNeededGrams,
      volumeInMl,
      totalWaxGrams,
      totalFragranceGrams,
      waxCostPerCandle,
      fragranceCostPerCandle,
      materialCostPerCandle,
      totalMaterialCost,
      suggestedPricePerCandle,
      totalRevenue,
      profitPerCandle,
      totalProfit,
    };
  };

  const results = calculateCosts();

  return (
    <section id="calculator" className="py-24 bg-gradient-to-b from-card/30 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            Calculate Your Costs
          </h2>
          <p className="text-xl text-muted-foreground">
            Get accurate pricing for your candle business
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Input Panel */}
          <Card className="bg-card border-2 border-primary/20 p-8 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="quantity" className="text-foreground">Quantity (Number of Candles)</Label>
              <Input
                id="quantity"
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="bg-input border-primary/30 text-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sizing-method" className="text-foreground">Sizing Method</Label>
              <Select value={sizingMethod} onValueChange={setSizingMethod}>
                <SelectTrigger className="bg-input border-primary/30 text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-popover border-primary/30">
                  <SelectItem value="volume">Container Volume</SelectItem>
                  <SelectItem value="dimensions">Container Dimensions</SelectItem>
                  <SelectItem value="direct">Direct Wax Weight</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="container-volume" className="text-foreground">Container Volume</Label>
              <div className="flex gap-2">
                <Input
                  id="container-volume"
                  type="number"
                  value={containerVolume}
                  onChange={(e) => setContainerVolume(Number(e.target.value))}
                  className="bg-input border-primary/30 text-foreground flex-1"
                />
                <Select value={volumeUnit} onValueChange={setVolumeUnit}>
                  <SelectTrigger className="bg-input border-primary/30 text-foreground w-24">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-primary/30">
                    <SelectItem value="ml">ml</SelectItem>
                    <SelectItem value="L">L</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="fragrance-load" className="text-foreground">
                Fragrance Load ({fragranceLoad}%)
              </Label>
              <Slider
                id="fragrance-load"
                value={[fragranceLoad]}
                onValueChange={(value) => setFragranceLoad(value[0])}
                max={15}
                min={5}
                step={1}
                className="py-4"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="wax-price" className="text-foreground">Wax Price (ZAR/kg)</Label>
                <div className="flex gap-2">
                  <Input
                    id="wax-price"
                    type="number"
                    value={waxPrice}
                    onChange={(e) => setWaxPrice(Number(e.target.value))}
                    className="bg-input border-primary/30 text-foreground"
                  />
                  <Button 
                    variant="outline" 
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    onClick={() => toast.info("Supplier search coming soon!")}
                  >
                    Find
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fragrance-price" className="text-foreground">Fragrance (ZAR/kg)</Label>
                <div className="flex gap-2">
                  <Input
                    id="fragrance-price"
                    type="number"
                    value={fragrancePrice}
                    onChange={(e) => setFragrancePrice(Number(e.target.value))}
                    className="bg-input border-primary/30 text-foreground"
                  />
                  <Button 
                    variant="outline" 
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    onClick={() => toast.info("Supplier search coming soon!")}
                  >
                    Find
                  </Button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="container-price" className="text-foreground">Container (ZAR)</Label>
                <Input
                  id="container-price"
                  type="number"
                  value={containerPrice}
                  onChange={(e) => setContainerPrice(Number(e.target.value))}
                  className="bg-input border-primary/30 text-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="wick-price" className="text-foreground">Wick (ZAR)</Label>
                <Input
                  id="wick-price"
                  type="number"
                  value={wickPrice}
                  onChange={(e) => setWickPrice(Number(e.target.value))}
                  className="bg-input border-primary/30 text-foreground"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="label-price" className="text-foreground">Label (ZAR)</Label>
                <Input
                  id="label-price"
                  type="number"
                  value={labelPrice}
                  onChange={(e) => setLabelPrice(Number(e.target.value))}
                  className="bg-input border-primary/30 text-foreground"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="profit-margin" className="text-foreground">
                Profit Margin ({profitMargin[0]}%)
              </Label>
              <Slider
                id="profit-margin"
                value={profitMargin}
                onValueChange={setProfitMargin}
                max={100}
                min={0}
                step={5}
                className="py-4"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location" className="text-foreground">Location</Label>
              <div className="flex gap-2">
                <Input
                  id="location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter location or detect"
                  className="bg-input border-primary/30 text-foreground"
                />
                <Button 
                  onClick={detectLocation}
                  className="bg-primary hover:bg-secondary text-primary-foreground"
                >
                  <MapPin className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Results Panel */}
          <Card className="bg-gradient-to-br from-card to-card/50 border-2 border-primary p-8 space-y-6">
            <h3 className="text-2xl font-serif font-bold text-foreground">Materials (per candle)</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-foreground">Wax Required:</span>
                <span className="font-semibold text-foreground">{results.waxNeededGrams.toFixed(2)} g</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-foreground">Fragrance Required:</span>
                <span className="font-semibold text-foreground">{results.fragranceNeededGrams.toFixed(2)} g</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-foreground">Container Volume:</span>
                <span className="font-semibold text-foreground">{results.volumeInMl.toFixed(2)} ml</span>
              </div>
            </div>

            <div className="pt-4 border-t border-primary/20">
              <h3 className="text-2xl font-serif font-bold text-foreground mb-4">
                Total Materials ({quantity} candles)
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-foreground">Total Wax:</span>
                  <span className="font-semibold text-foreground">{results.totalWaxGrams.toFixed(2)} g</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground">Total Fragrance:</span>
                  <span className="font-semibold text-foreground">{results.totalFragranceGrams.toFixed(2)} g</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-primary/20">
              <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Costs Per Candle</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-foreground">Wax Cost:</span>
                  <span className="font-semibold text-foreground">R{results.waxCostPerCandle.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground">Fragrance Cost:</span>
                  <span className="font-semibold text-foreground">R{results.fragranceCostPerCandle.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground">Container Cost:</span>
                  <span className="font-semibold text-foreground">R{containerPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground">Wick Cost:</span>
                  <span className="font-semibold text-foreground">R{wickPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground">Label Cost:</span>
                  <span className="font-semibold text-foreground">R{labelPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-primary/20">
                  <span className="font-bold text-foreground">Total Cost Per Candle:</span>
                  <span className="font-bold text-primary">R{results.materialCostPerCandle.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t-2 border-primary">
              <h3 className="text-2xl font-serif font-bold text-foreground mb-4">
                Pricing ({quantity} candles)
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-foreground">Total Cost:</span>
                  <span className="font-semibold text-foreground">R{results.totalMaterialCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground">Selling Price Per Candle:</span>
                  <span className="font-semibold text-primary">R{results.suggestedPricePerCandle.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground">Total Selling Price:</span>
                  <span className="font-semibold text-primary">R{results.totalRevenue.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground">Profit Per Candle:</span>
                  <span className="font-semibold text-primary">R{results.profitPerCandle.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-primary/20">
                  <span className="font-bold text-foreground">Total Profit:</span>
                  <span className="font-bold text-primary">R{results.totalProfit.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <Button 
              onClick={() => onCreateOrder({
                quantity,
                waxCost: results.waxCostPerCandle * quantity,
                fragranceCost: results.fragranceCostPerCandle * quantity,
                containerCost: containerPrice * quantity,
                wickCost: wickPrice * quantity,
                labelCost: labelPrice * quantity,
                totalMaterialCost: results.totalMaterialCost,
                profitMargin: profitMargin[0],
                suggestedPrice: results.suggestedPricePerCandle,
                totalRevenue: results.totalRevenue,
                totalProfit: results.totalProfit,
              })}
              className="w-full bg-primary hover:bg-secondary text-primary-foreground font-bold text-lg py-6 shadow-[var(--shadow-gold)] hover:shadow-[var(--shadow-glow)] transition-all hover:scale-105"
            >
              Create Order
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Calculator;
