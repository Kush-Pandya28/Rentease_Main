import { useState } from "react";
import { useParams, Link, Navigate, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, ShoppingCart, Truck, Shield, RotateCcw, Calendar } from "lucide-react";
import { format, addDays } from "date-fns";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { allProducts, productReviews } from "@/data/mockData";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/hooks/use-toast";

const ProductDetail = () => {
  const { id } = useParams();
  const { addItem } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [selectedTenure, setSelectedTenure] = useState(3);
  const [selectedImage, setSelectedImage] = useState(0);
  const [deliveryDate, setDeliveryDate] = useState<Date>();

  if (!isAuthenticated) return <Navigate to="/login" />;

  const product = allProducts.find((p) => p.id === id);

  if (!product) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center"><h1 className="text-2xl font-bold">Product Not Found</h1><Link to="/" className="text-accent mt-4 inline-block">Go Home</Link></div>
    </div>
  );

  const currentPlan = product.rentalPlans.find((p) => p.tenure === selectedTenure) || product.rentalPlans[0];
  const related = allProducts.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addItem({ productId: product.id, name: product.name, image: product.image, tenure: selectedTenure, pricePerMonth: currentPlan.price, deposit: product.deposit, quantity: 1 });
    toast({ title: "Added to cart!", description: `${product.name} (${selectedTenure} months) added.` });
    navigate("/cart");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 lg:pt-24">
        <div className="container mx-auto px-4 lg:px-8 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link to="/" className="hover:text-foreground">Home</Link><span>/</span>
            <Link to={`/category/${product.categorySlug}`} className="hover:text-foreground">{product.category}</Link><span>/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Image Gallery */}
            <div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="aspect-square bg-muted rounded-lg overflow-hidden mb-4">
                <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
              </motion.div>
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)} className={cn("w-20 h-20 rounded-md overflow-hidden border-2 transition-colors", selectedImage === i ? "border-accent" : "border-border")}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              {product.badge && <Badge className="bg-accent text-accent-foreground mb-3">{product.badge}</Badge>}
              <h1 className="text-3xl font-bold text-foreground">{product.name}</h1>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-accent text-accent" />
                  <span className="font-semibold">{product.rating}</span>
                </div>
                <span className="text-muted-foreground">({product.reviews} reviews)</span>
              </div>

              <p className="text-muted-foreground mt-4">{product.description}</p>

              {/* Tenure Selector */}
              <div className="mt-6">
                <h3 className="font-semibold text-foreground mb-3">Select Rental Tenure</h3>
                <div className="grid grid-cols-4 gap-3">
                  {product.rentalPlans.map((plan) => (
                    <button key={plan.tenure} onClick={() => setSelectedTenure(plan.tenure)}
                      className={cn("p-3 rounded-lg border-2 text-center transition-all", selectedTenure === plan.tenure ? "border-accent bg-accent/10" : "border-border hover:border-accent/50")}>
                      <div className="text-sm font-semibold">{plan.tenure} Mo</div>
                      <div className="text-lg font-bold text-foreground">₹{plan.price}</div>
                      <div className="text-xs text-muted-foreground">/month</div>
                      {plan.discount > 0 && <div className="text-xs text-green-600 font-medium mt-1">Save {plan.discount}%</div>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pricing Summary */}
              <div className="mt-6 bg-card border border-border rounded-lg p-4 space-y-2">
                <div className="flex justify-between"><span className="text-muted-foreground">Monthly Rent</span><span className="font-semibold">₹{currentPlan.price}/mo</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Security Deposit (refundable)</span><span className="font-semibold">₹{product.deposit}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Total for {selectedTenure} months</span><span className="font-bold text-foreground">₹{currentPlan.price * selectedTenure}</span></div>
                <div className="border-t border-border pt-2 mt-2">
                  <div className="flex justify-between text-sm"><span className="text-muted-foreground">EMI equivalent</span><span className="font-medium">₹{Math.round((currentPlan.price * selectedTenure + product.deposit) / selectedTenure)}/mo (incl. deposit)</span></div>
                </div>
              </div>

              {/* Delivery Date */}
              <div className="mt-6">
                <h3 className="font-semibold text-foreground mb-3">Preferred Delivery Date</h3>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !deliveryDate && "text-muted-foreground")}>
                      <Calendar className="mr-2 h-4 w-4" />
                      {deliveryDate ? format(deliveryDate, "PPP") : "Select delivery date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <CalendarComponent mode="single" selected={deliveryDate} onSelect={setDeliveryDate}
                      disabled={(date) => date < addDays(new Date(), 2)} initialFocus className="p-3 pointer-events-auto" />
                  </PopoverContent>
                </Popover>
              </div>

              {/* CTA */}
              <div className="mt-6 flex gap-3">
                <Button onClick={handleAddToCart} className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 h-12 text-lg">
                  <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
                </Button>
                <Button variant="outline" className="flex-1 h-12 text-lg" asChild>
                  <Link to="/cart">Rent Now</Link>
                </Button>
              </div>

              {/* Trust */}
              <div className="mt-6 grid grid-cols-3 gap-4">
                {[{ icon: Truck, label: "Free Delivery & Setup" }, { icon: Shield, label: "Damage Protection" }, { icon: RotateCcw, label: "Free Returns" }].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex flex-col items-center text-center gap-1">
                    <Icon className="h-5 w-5 text-accent" /><span className="text-xs text-muted-foreground">{label}</span>
                  </div>
                ))}
              </div>

              {/* Specifications */}
              <div className="mt-8">
                <h3 className="text-lg font-semibold text-foreground mb-4">Specifications</h3>
                <div className="space-y-2">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-border last:border-0">
                      <span className="text-muted-foreground">{key}</span>
                      <span className="font-medium text-foreground">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-foreground mb-6">Customer Reviews</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {productReviews.map((review) => (
                <div key={review.id} className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className={cn("h-4 w-4", i < review.rating ? "fill-accent text-accent" : "text-border")} />)}</div>
                    {review.verified && <Badge variant="secondary" className="text-xs">Verified</Badge>}
                  </div>
                  <p className="text-foreground">{review.comment}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-sm font-medium text-foreground">{review.userName}</span>
                    <span className="text-xs text-muted-foreground">{review.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Related Products */}
          {related.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-bold text-foreground mb-6">Related Products</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {related.map((p) => (
                  <Link key={p.id} to={`/product/${p.id}`} className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow group">
                    <div className="aspect-[4/3] bg-muted overflow-hidden">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-foreground text-sm">{p.name}</h3>
                      <p className="font-bold mt-1">₹{p.pricePerMonth}<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />

      {/* Mobile Sticky CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4 z-40">
        <div className="flex items-center justify-between">
          <div><span className="text-xl font-bold">₹{currentPlan.price}</span><span className="text-sm text-muted-foreground">/mo</span></div>
          <Button onClick={handleAddToCart} className="bg-accent text-accent-foreground hover:bg-accent/90"><ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart</Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
