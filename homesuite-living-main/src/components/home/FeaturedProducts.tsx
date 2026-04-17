import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { featuredProducts } from "@/data/mockData";

const FeaturedProducts = () => {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">
              Popular Rentals
            </h2>
            <p className="text-muted-foreground text-lg">
              Most rented furniture & appliances by our customers
            </p>
          </div>
          <Button variant="ghost" asChild className="hidden md:inline-flex text-accent hover:text-accent/80">
            <Link to="/category/all">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <Link
                to={`/product/${product.id}`}
                className="group block bg-card rounded-xl overflow-hidden border border-border hover:shadow-lg transition-shadow duration-300"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  {product.badge && (
                    <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground border-0">
                      {product.badge}
                    </Badge>
                  )}
                </div>

                {/* Info */}
                <div className="p-5">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                    {product.category}
                  </p>
                  <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1 mb-3">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="text-sm font-medium text-foreground">{product.rating}</span>
                    <span className="text-sm text-muted-foreground">({product.reviews})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xl font-bold text-foreground">₹{product.pricePerMonth}</span>
                      <span className="text-sm text-muted-foreground">/mo</span>
                      {product.originalPrice && (
                        <span className="ml-2 text-sm text-muted-foreground line-through">
                          ₹{product.originalPrice}
                        </span>
                      )}
                    </div>
                    <Button size="icon" variant="outline" className="rounded-full h-9 w-9">
                      <ShoppingCart className="h-4 w-4" />
                    </Button>
                  </div>
                  {product.deposit && (
                    <p className="text-xs text-muted-foreground mt-2">
                      Refundable deposit: ₹{product.deposit}
                    </p>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8 md:hidden">
          <Button variant="outline" asChild className="rounded-full">
            <Link to="/category/all">
              View All Products <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
