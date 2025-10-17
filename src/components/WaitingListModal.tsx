import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

interface WaitingListModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const WaitingListModal = ({ open, onOpenChange }: WaitingListModalProps) => {
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    productType: "",
    email: "",
    receiveUpdates: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.email) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Here you would normally send this to a backend/database
    console.log("Waiting list submission:", formData);
    
    toast.success("Thank you for joining our waiting list! We'll be in touch soon.");
    
    // Reset form
    setFormData({
      fullName: "",
      companyName: "",
      productType: "",
      email: "",
      receiveUpdates: false,
    });
    
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-2 border-primary sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif text-primary">Join Our Waiting List</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Be the first to know when we launch new features and supplier integrations.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-foreground">
              Full Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="fullName"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="bg-input border-primary/30 text-foreground"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="companyName" className="text-foreground">Company Name (Optional)</Label>
            <Input
              id="companyName"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              className="bg-input border-primary/30 text-foreground"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="productType" className="text-foreground">Product Type</Label>
            <Select 
              value={formData.productType} 
              onValueChange={(value) => setFormData({ ...formData, productType: value })}
            >
              <SelectTrigger className="bg-input border-primary/30 text-foreground">
                <SelectValue placeholder="Select product type" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-primary/30">
                <SelectItem value="candles">Candles</SelectItem>
                <SelectItem value="soap">Soap</SelectItem>
                <SelectItem value="hair-products">Hair Products</SelectItem>
                <SelectItem value="sweets">Sweets</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground">
              Email Address <span className="text-destructive">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-input border-primary/30 text-foreground"
              required
            />
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="updates"
              checked={formData.receiveUpdates}
              onCheckedChange={(checked) => 
                setFormData({ ...formData, receiveUpdates: checked as boolean })
              }
              className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
            />
            <Label
              htmlFor="updates"
              className="text-sm text-foreground cursor-pointer"
            >
              I would like to receive updates about new features and suppliers
            </Label>
          </div>

          <div className="flex gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1 border-primary/30 text-foreground hover:bg-muted"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-primary hover:bg-secondary text-primary-foreground font-semibold shadow-[var(--shadow-gold)] hover:scale-105 transition-all"
            >
              Join Waiting List
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default WaitingListModal;
