import { motion } from "framer-motion";
import { Search, Truck, Smile } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Choose What You Need",
    description: "Browse furniture and appliances. Pick items, select a rental tenure (3 to 12 months), and place your order.",
    step: "01",
  },
  {
    icon: Truck,
    title: "We Deliver & Set Up",
    description: "Free doorstep delivery and professional installation. Schedule a date that works for you — no extra charges.",
    step: "02",
  },
  {
    icon: Smile,
    title: "Use, Extend, or Return",
    description: "Enjoy your rented items. When your tenure ends, extend it, swap for something new, or return with free pickup.",
    step: "03",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-16 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">
            How It Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Rent furniture & appliances in 3 simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="text-center relative"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 mb-6">
                <step.icon className="h-7 w-7 text-accent" />
              </div>
              <span className="absolute -top-2 right-1/4 text-6xl font-bold text-foreground/5">
                {step.step}
              </span>
              <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
