import { Calculator, Clock, TrendingUp, Smartphone, MapPin, Coins } from "lucide-react";

const features = [
  {
    title: "Precision Pricing",
    description: "Calculate exact costs down to the cent with our advanced formula",
    icon: Calculator,
  },
  {
    title: "Time Savings",
    description: "Stop manually calculating - get instant results in seconds",
    icon: Clock,
  },
  {
    title: "Maximize Profit",
    description: "Set your ideal profit margin and see suggested selling prices",
    icon: TrendingUp,
  },
  {
    title: "Anywhere Access",
    description: "Calculate costs on any device, wherever you are",
    icon: Smartphone,
  },
  {
    title: "Local Suppliers",
    description: "Find nearby suppliers and compare prices instantly",
    icon: MapPin,
  },
  {
    title: "ZAR Support",
    description: "Built specifically for South African craft makers",
    icon: Coins,
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 bg-gradient-to-b from-background to-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
            Why Use Our Calculator?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to price your candles professionally
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-card border-l-4 border-primary rounded-lg p-8 hover:bg-card/80 transition-all duration-300 hover:translate-x-2 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <feature.icon className="h-10 w-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
              
              <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
