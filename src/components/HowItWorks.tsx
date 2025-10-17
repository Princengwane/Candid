import { Calculator, Coins, TrendingUp, MapPin } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Select Your Container",
    description: "Choose your container size and method - volume, dimensions, or direct wax weight",
    icon: Calculator,
  },
  {
    number: "02",
    title: "Enter Material Costs",
    description: "Input prices for wax, fragrance, containers, wicks, and labels in ZAR",
    icon: Coins,
  },
  {
    number: "03",
    title: "Review Cost Breakdown",
    description: "See detailed calculations showing exactly where your money goes",
    icon: TrendingUp,
  },
  {
    number: "04",
    title: "Find Local Suppliers",
    description: "Discover nearby suppliers and compare prices to get the best deals",
    icon: MapPin,
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Four simple steps to accurate candle pricing
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="group relative bg-card border-2 border-primary/20 rounded-lg p-8 hover:border-primary transition-all duration-300 hover:shadow-[var(--shadow-gold)] animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center font-bold text-primary-foreground shadow-[var(--shadow-gold)]">
                {step.number}
              </div>
              
              <div className="mb-6 mt-4">
                <step.icon className="h-12 w-12 text-primary group-hover:scale-110 transition-transform" />
              </div>
              
              <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                {step.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
