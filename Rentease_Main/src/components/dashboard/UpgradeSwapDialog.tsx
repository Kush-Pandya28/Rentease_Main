import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { allProducts } from "@/data/mockData";
import { toast } from "@/hooks/use-toast";

interface UpgradeSwapDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentItem: string;
}

const UpgradeSwapDialog = ({ open, onOpenChange, currentItem }: UpgradeSwapDialogProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  const currentProduct = allProducts.find((p) => p.name === currentItem);
  const sameCategoryProducts = allProducts.filter(
    (p) => p.categorySlug === currentProduct?.categorySlug && p.name !== currentItem
  );

  const selectedProduct = allProducts.find((p) => p.id === selected);
  const priceDiff = selectedProduct && currentProduct
    ? selectedProduct.pricePerMonth - currentProduct.pricePerMonth
    : 0;

  const handleConfirm = () => {
    toast({
      title: "Swap Requested!",
      description: `Your ${currentItem} will be swapped with ${selectedProduct?.name}. Our team will contact you within 24 hours.`,
    });
    onOpenChange(false);
    setSelected(null);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Upgrade / Swap</DialogTitle>
          <DialogDescription>
            Swap your <span className="font-medium text-foreground">{currentItem}</span> with another product from the same category.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 mt-4">
          {sameCategoryProducts.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">No other products available in this category.</p>
          ) : (
            sameCategoryProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => setSelected(product.id)}
                className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                  selected === product.id ? "border-accent bg-accent/5" : "border-border hover:border-accent/50"
                }`}
              >
                <img src={product.image} alt={product.name} className="h-16 w-16 rounded-md object-cover" />
                <div className="flex-1">
                  <p className="font-medium text-foreground text-sm">{product.name}</p>
                  <p className="text-sm text-muted-foreground">₹{product.pricePerMonth}/mo</p>
                </div>
                {product.pricePerMonth > (currentProduct?.pricePerMonth || 0) ? (
                  <Badge variant="secondary" className="text-xs">+₹{product.pricePerMonth - (currentProduct?.pricePerMonth || 0)}/mo</Badge>
                ) : product.pricePerMonth < (currentProduct?.pricePerMonth || 0) ? (
                  <Badge className="bg-green-100 text-green-800 text-xs">-₹{(currentProduct?.pricePerMonth || 0) - product.pricePerMonth}/mo</Badge>
                ) : (
                  <Badge variant="outline" className="text-xs">Same price</Badge>
                )}
              </div>
            ))
          )}
        </div>

        {selected && (
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Price difference</span>
              <span className={`font-semibold ${priceDiff > 0 ? "text-red-600" : priceDiff < 0 ? "text-green-600" : "text-foreground"}`}>
                {priceDiff > 0 ? `+₹${priceDiff}` : priceDiff < 0 ? `-₹${Math.abs(priceDiff)}` : "No change"}/mo
              </span>
            </div>
          </div>
        )}

        <div className="flex gap-3 mt-4">
          <Button variant="outline" className="flex-1" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90" disabled={!selected} onClick={handleConfirm}>
            Confirm Swap
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default UpgradeSwapDialog;
