import { useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, Package, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const OrderConfirmation = () => {
  const orderId = useMemo(() => {
    try {
      const raw = localStorage.getItem("rentease_last_order");
      if (!raw) return `ORD${Date.now().toString().slice(-6)}`;
      const parsed = JSON.parse(raw);
      return parsed?.id || `ORD${Date.now().toString().slice(-6)}`;
    } catch {
      return `ORD${Date.now().toString().slice(-6)}`;
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 lg:pt-24">
        <div className="container mx-auto px-4 py-20 text-center max-w-lg">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200 }}>
            <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
          </motion.div>
          <h1 className="text-3xl font-bold text-foreground mb-3">Order Placed Successfully!</h1>
          <p className="text-muted-foreground mb-2">Thank you for choosing RentEase. Your order has been confirmed.</p>
          <p className="text-sm text-muted-foreground mb-8">Order ID: <span className="font-mono font-semibold text-foreground">{orderId}</span></p>

          <div className="bg-card border border-border rounded-lg p-6 text-left mb-8">
            <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2"><Package className="h-5 w-5 text-accent" /> What's Next?</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Our team will contact you to confirm the delivery schedule.</li>
              <li>• Free delivery and setup is included with your order.</li>
              <li>• Track your order from your dashboard.</li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/dashboard">Go to Dashboard <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/">Continue Browsing</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OrderConfirmation;
