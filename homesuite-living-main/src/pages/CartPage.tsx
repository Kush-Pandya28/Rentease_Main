import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Trash2, Minus, Plus, Tag, ArrowRight, ShoppingBag } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/contexts/CartContext";
import { toast } from "@/hooks/use-toast";
import { useState } from "react";

const CartPage = () => {
  const { items, removeItem, totalMonthly, totalDeposit, appliedCoupon, discount, applyCoupon, removeCoupon, clearCart } = useCart();
  const [couponInput, setCouponInput] = useState("");

  const handleApplyCoupon = () => {
    if (applyCoupon(couponInput)) {
      toast({ title: "Coupon applied!", description: `${couponInput.toUpperCase()} discount applied.` });
      setCouponInput("");
    } else {
      toast({ title: "Invalid coupon", description: "This coupon code is invalid or minimum order not met.", variant: "destructive" });
    }
  };

  if (items.length === 0) return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 lg:pt-24">
        <div className="container mx-auto px-4 py-20 text-center">
          <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold text-foreground mb-2">Your cart is empty</h1>
          <p className="text-muted-foreground mb-6">Browse our catalog and add items to get started.</p>
          <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90"><Link to="/category/furniture">Browse Products</Link></Button>
        </div>
      </main>
      <Footer />
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 lg:pt-24">
        <div className="container mx-auto px-4 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-foreground mb-8">Your Cart ({items.length} items)</h1>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item, i) => (
                <motion.div key={item.productId} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                  className="bg-card border border-border rounded-lg p-4 flex gap-4">
                  <div className="w-24 h-24 bg-muted rounded-md overflow-hidden shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground">{item.name}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{item.tenure} months tenure</p>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => removeItem(item.productId)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div>
                        <span className="font-bold text-foreground">₹{item.pricePerMonth}</span><span className="text-sm text-muted-foreground">/mo</span>
                      </div>
                      <span className="text-sm text-muted-foreground">Deposit: ₹{item.deposit}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-card border border-border rounded-lg p-6 h-fit sticky top-28">
              <h2 className="text-lg font-semibold text-foreground mb-4">Order Summary</h2>
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.productId} className="flex justify-between text-sm">
                    <span className="text-muted-foreground truncate mr-2">{item.name}</span>
                    <span className="font-medium shrink-0">₹{item.pricePerMonth}/mo</span>
                  </div>
                ))}
                <div className="border-t border-border pt-3">
                  <div className="flex justify-between"><span className="text-muted-foreground">Monthly Rent</span><span className="font-semibold">₹{totalMonthly}</span></div>
                  <div className="flex justify-between mt-1"><span className="text-muted-foreground">Total Deposit</span><span className="font-semibold">₹{totalDeposit}</span></div>
                  {appliedCoupon && (
                    <div className="flex justify-between mt-1 text-green-600">
                      <span className="flex items-center gap-1"><Tag className="h-3 w-3" />{appliedCoupon}</span>
                      <span>-₹{Math.round(discount)}</span>
                    </div>
                  )}
                </div>
                <div className="border-t border-border pt-3">
                  <div className="flex justify-between text-lg"><span className="font-semibold">Due Now</span><span className="font-bold">₹{totalDeposit + totalMonthly - Math.round(discount)}</span></div>
                  <p className="text-xs text-muted-foreground mt-1">(First month rent + refundable deposit)</p>
                </div>
              </div>

              {/* Coupon */}
              {!appliedCoupon ? (
                <div className="mt-4 flex gap-2">
                  <Input placeholder="Coupon code" value={couponInput} onChange={(e) => setCouponInput(e.target.value)} className="flex-1" />
                  <Button variant="outline" onClick={handleApplyCoupon} disabled={!couponInput}>Apply</Button>
                </div>
              ) : (
                <div className="mt-4 flex items-center justify-between bg-green-50 dark:bg-green-950 p-3 rounded-md">
                  <span className="text-sm text-green-700 dark:text-green-400 font-medium">{appliedCoupon} applied</span>
                  <Button variant="ghost" size="sm" onClick={removeCoupon} className="text-xs">Remove</Button>
                </div>
              )}

              <Button asChild className="w-full mt-6 bg-accent text-accent-foreground hover:bg-accent/90 h-12">
                <Link to="/checkout">Proceed to Checkout <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CartPage;
