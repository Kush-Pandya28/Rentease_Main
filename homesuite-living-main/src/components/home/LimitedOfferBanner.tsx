import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const LimitedOfferBanner = () => {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-2xl overflow-hidden bg-foreground text-primary-foreground p-8 lg:p-16 text-center"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 bg-accent/20 rounded-full px-4 py-1.5 mb-6">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium text-accent">Limited Time Offer</span>
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">
              Get 30% Off Your First Month
            </h2>
            <p className="text-primary-foreground/60 text-lg mb-8 max-w-lg mx-auto">
              Use code <span className="font-bold text-accent">WELCOME30</span> at checkout. Valid for new customers only. Rent furniture or appliances today!
            </p>
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-8 h-12"
            >
              <Link to="/category/furniture">Start Renting Now</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LimitedOfferBanner;
