import { motion } from "framer-motion";
import { Truck, RotateCcw, Shield, Wrench } from "lucide-react";

const badges = [
  { icon: Truck, title: "Free Delivery & Setup", desc: "Doorstep delivery with professional installation" },
  { icon: RotateCcw, title: "Easy Returns", desc: "Free pickup at the end of your rental tenure" },
  { icon: Shield, title: "Quality Assured", desc: "Sanitized, well-maintained furniture & appliances" },
  { icon: Wrench, title: "Free Maintenance", desc: "Request repairs anytime, resolved within 48 hours" },
];

const TrustBadges = () => {
  return (
    <section className="py-12 lg:py-16 border-y border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {badges.map((badge, i) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <badge.icon className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground text-sm">{badge.title}</h4>
                <p className="text-xs text-muted-foreground mt-0.5">{badge.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
