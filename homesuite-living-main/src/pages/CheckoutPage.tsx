import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { format, addDays } from "date-fns";
import { Calendar, CreditCard, Lock, MapPin } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, totalMonthly, totalDeposit, discount, appliedCoupon, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [deliveryDate, setDeliveryDate] = useState<Date>();
  const [address, setAddress] = useState({ fullName: "", phone: "", street: "", city: "", pincode: "", landmark: "" });
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "", name: "" });
  const [isProcessing, setIsProcessing] = useState(false);

  if (items.length === 0) { navigate("/cart"); return null; }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.fullName || !address.phone || !address.street || !address.city || !address.pincode) {
      toast({ title: "Missing address", description: "Please fill in all address fields.", variant: "destructive" }); return;
    }
    if (!card.number || !card.expiry || !card.cvv || !card.name) {
      toast({ title: "Missing payment details", description: "Please fill in all payment fields.", variant: "destructive" }); return;
    }
    setIsProcessing(true);
    await new Promise((r) => setTimeout(r, 2000));
    clearCart();
    navigate("/order-confirmation");
  };

  const dueNow = totalDeposit + totalMonthly - Math.round(discount);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 lg:pt-24">
        <div className="container mx-auto px-4 lg:px-8 py-8">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link to="/cart" className="hover:text-foreground">Cart</Link><span>/</span><span className="text-foreground">Checkout</span>
          </nav>
          <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>

          <form onSubmit={handlePlaceOrder}>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                {/* Delivery Address */}
                <div className="bg-card border border-border rounded-lg p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2"><MapPin className="h-5 w-5 text-accent" /> Delivery Address</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><Label htmlFor="fullName">Full Name</Label><Input id="fullName" value={address.fullName} onChange={(e) => setAddress({ ...address, fullName: e.target.value })} required /></div>
                    <div><Label htmlFor="phone">Phone Number</Label><Input id="phone" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} required /></div>
                    <div className="sm:col-span-2"><Label htmlFor="street">Street Address</Label><Input id="street" value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} required /></div>
                    <div><Label htmlFor="city">City</Label><Input id="city" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} required /></div>
                    <div><Label htmlFor="pincode">Pincode</Label><Input id="pincode" value={address.pincode} onChange={(e) => setAddress({ ...address, pincode: e.target.value })} required /></div>
                    <div className="sm:col-span-2"><Label htmlFor="landmark">Landmark (Optional)</Label><Input id="landmark" value={address.landmark} onChange={(e) => setAddress({ ...address, landmark: e.target.value })} /></div>
                  </div>
                </div>

                {/* Delivery Date */}
                <div className="bg-card border border-border rounded-lg p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2"><Calendar className="h-5 w-5 text-accent" /> Preferred Delivery Date</h2>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className={cn("w-full sm:w-[280px] justify-start text-left font-normal", !deliveryDate && "text-muted-foreground")}>
                        <Calendar className="mr-2 h-4 w-4" />{deliveryDate ? format(deliveryDate, "PPP") : "Select a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <CalendarComponent mode="single" selected={deliveryDate} onSelect={setDeliveryDate} disabled={(date) => date < addDays(new Date(), 2)} initialFocus className="p-3 pointer-events-auto" />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Payment */}
                <div className="bg-card border border-border rounded-lg p-6">
                  <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2"><CreditCard className="h-5 w-5 text-accent" /> Payment Details</h2>
                  <div className="space-y-4">
                    <div><Label htmlFor="cardName">Name on Card</Label><Input id="cardName" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} required /></div>
                    <div><Label htmlFor="cardNumber">Card Number</Label><Input id="cardNumber" placeholder="1234 5678 9012 3456" value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value.replace(/\D/g, "").slice(0, 16) })} required /></div>
                    <div className="grid grid-cols-2 gap-4">
                      <div><Label htmlFor="expiry">Expiry (MM/YY)</Label><Input id="expiry" placeholder="MM/YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: e.target.value })} required /></div>
                      <div><Label htmlFor="cvv">CVV</Label><Input id="cvv" type="password" placeholder="•••" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })} required /></div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mt-4 flex items-center gap-1"><Lock className="h-3 w-3" /> Your payment information is encrypted and secure.</p>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-card border border-border rounded-lg p-6 h-fit sticky top-28">
                <h2 className="text-lg font-semibold text-foreground mb-4">Order Summary</h2>
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={item.productId} className="flex justify-between text-sm">
                      <span className="text-muted-foreground truncate mr-2">{item.name}</span>
                      <span className="shrink-0">₹{item.pricePerMonth}/mo</span>
                    </div>
                  ))}
                  <div className="border-t border-border pt-2 mt-2 space-y-1">
                    <div className="flex justify-between text-sm"><span className="text-muted-foreground">Monthly Rent</span><span>₹{totalMonthly}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-muted-foreground">Deposit</span><span>₹{totalDeposit}</span></div>
                    {discount > 0 && <div className="flex justify-between text-sm text-green-600"><span>{appliedCoupon}</span><span>-₹{Math.round(discount)}</span></div>}
                  </div>
                  <div className="border-t border-border pt-2 mt-2">
                    <div className="flex justify-between text-lg font-bold"><span>Due Now</span><span>₹{dueNow}</span></div>
                  </div>
                </div>
                <Button type="submit" disabled={isProcessing} className="w-full mt-6 bg-accent text-accent-foreground hover:bg-accent/90 h-12">
                  {isProcessing ? "Processing..." : `Pay ₹${dueNow}`}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CheckoutPage;
