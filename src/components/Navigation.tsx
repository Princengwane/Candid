import { Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface NavigationProps {
  onOpenWaitingList: () => void;
}

const Navigation = ({ onOpenWaitingList }: NavigationProps) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Flame className="h-8 w-8 text-primary" />
            <span className="text-xl font-serif font-bold text-primary">
              Candle Cost Calculator
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-foreground hover:text-primary transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-foreground hover:text-primary transition-colors">
              How It Works
            </a>
          </div>
          
          <div className="flex items-center gap-4">
            <Link to="/calculator">
              <Button 
                className="bg-primary hover:bg-secondary text-primary-foreground font-semibold shadow-[var(--shadow-gold)] transition-all hover:scale-105"
              >
                Launch Calculator
              </Button>
            </Link>
            <Button 
              onClick={onOpenWaitingList}
              variant="outline" 
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all"
            >
              Join Waiting List
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
