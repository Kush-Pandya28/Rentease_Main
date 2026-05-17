import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import categoryLivingRoom from "@/assets/category-living-room.jpg";
import categoryAppliances from "@/assets/category-appliances.jpg";
import { allProducts } from "@/data/mockData";

const FURNITURE_SLUGS = new Set(["bedroom", "living-room", "office", "furniture"]);

const furnitureCount = allProducts.filter((p) => FURNITURE_SLUGS.has(p.categorySlug)).length;
const appliancesCount = allProducts.filter((p) => p.categorySlug === "appliances").length;

const categories = [
  { name: "Furniture", image: categoryLivingRoom, href: "/category/furniture", count: `${furnitureCount}+ items` },
  { name: "Appliances", image: categoryAppliances, href: "/category/appliances", count: `${appliancesCount}+ items` },
];

const CategoryGrid = () => {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">
            Browse by Category
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Find the perfect furniture and appliances for your home
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 max-w-4xl mx-auto">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Link
                to={cat.href}
                className="group relative block rounded-xl overflow-hidden aspect-[4/5]"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-sm text-primary-foreground/60 mb-1">{cat.count}</p>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-primary-foreground">{cat.name}</h3>
                    <ArrowRight className="h-5 w-5 text-accent transform translate-x-0 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
