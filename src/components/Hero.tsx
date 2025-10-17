import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-candles.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 pt-24 pb-16 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          <div className="mb-8">
            <div className="inline-flex items-center gap-3 bg-card/50 backdrop-blur-sm border border-primary/20 rounded-full px-6 py-3 mb-6">
              <Search className="h-5 w-5 text-primary" />
              <Input 
                placeholder="Search: Candles, Soap, Wax, Fragrance..." 
                className="border-0 bg-transparent text-foreground placeholder:text-muted-foreground focus-visible:ring-0 w-64"
              />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary leading-tight">
            Candle Cost Calculator
          </h1>
          
          <p className="text-xl md:text-2xl text-foreground/90 max-w-2xl mx-auto leading-relaxed">
            Accurately price your candles in ZAR with just a few clicks. Find local suppliers, compare prices, and maximize your profits.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Link to="/calculator">
              <Button 
                size="lg"
                className="bg-primary hover:bg-secondary text-primary-foreground font-bold text-lg px-8 py-6 shadow-[var(--shadow-gold)] hover:shadow-[var(--shadow-glow)] transition-all hover:scale-105"
              >
                Get Started Free
              </Button>
            </Link>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold text-lg px-8 py-6 transition-all"
            >
              Learn More
            </Button>
          </div>
          
          <div className="pt-8 text-sm text-muted-foreground">
            <p>🇿🇦 Proudly supporting South African craft makers</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
