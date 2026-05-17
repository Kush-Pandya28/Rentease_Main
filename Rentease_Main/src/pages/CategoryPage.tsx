import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Filter, SlidersHorizontal, Star, ShoppingCart } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { allProducts, categories, mockServiceAreas } from "@/data/mockData";
import { useCart } from "@/contexts/CartContext";
import { toast } from "@/hooks/use-toast";

const FURNITURE_CATEGORY_SLUGS = new Set(["bedroom", "living-room", "office", "furniture"]);

const CategoryPage = () => {
  const { slug } = useParams();
  const { addItem } = useCart();
  const [sortBy, setSortBy] = useState("popularity");
  const [priceRange, setPriceRange] = useState([0, 1500]);
  const [selectedTenures, setSelectedTenures] = useState<number[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [selectedCity, setSelectedCity] = useState("all");

  const cities = mockServiceAreas.map((a) => a.city);

  const category = slug ? categories.find((c) => c.slug === slug) : undefined;
  const categoryName = category?.name || (slug ? "All Products" : "Products");

  let filtered = slug
    ? allProducts.filter((p) =>
        slug === "furniture" ? FURNITURE_CATEGORY_SLUGS.has(p.categorySlug) : p.categorySlug === slug
      )
    : allProducts;
  filtered = filtered.filter((p) => p.pricePerMonth >= priceRange[0] && p.pricePerMonth <= priceRange[1]);
  if (selectedCity !== "all") filtered = filtered.filter((p) => p.city === selectedCity);
  if (minRating > 0) filtered = filtered.filter((p) => p.rating >= minRating);

  if (sortBy === "price-low") filtered.sort((a, b) => a.pricePerMonth - b.pricePerMonth);
  else if (sortBy === "price-high") filtered.sort((a, b) => b.pricePerMonth - a.pricePerMonth);
  else if (sortBy === "rating") filtered.sort((a, b) => b.rating - a.rating);
  else filtered.sort((a, b) => b.reviews - a.reviews);

  const handleAddToCart = (product: typeof allProducts[0]) => {
    addItem({
      productId: product.id, name: product.name, image: product.image,
      tenure: 3, pricePerMonth: product.pricePerMonth, deposit: product.deposit, quantity: 1,
    });
    toast({ title: "Added to cart!", description: `${product.name} added to your cart.` });
  };

  const FilterSidebar = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold text-foreground mb-3">Price Range</h3>
        <Slider value={priceRange} onValueChange={setPriceRange} max={1500} min={0} step={50} className="mb-2" />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>₹{priceRange[0]}/mo</span><span>₹{priceRange[1]}/mo</span>
        </div>
      </div>
      <div>
        <h3 className="font-semibold text-foreground mb-3">Rental Tenure</h3>
        {[3, 6, 9, 12].map((t) => (
          <label key={t} className="flex items-center gap-2 py-1 cursor-pointer">
            <Checkbox checked={selectedTenures.includes(t)} onCheckedChange={(c) => setSelectedTenures(c ? [...selectedTenures, t] : selectedTenures.filter((x) => x !== t))} />
            <span className="text-sm text-foreground">{t} Months</span>
          </label>
        ))}
      </div>
      <div>
        <h3 className="font-semibold text-foreground mb-3">Minimum Rating</h3>
        {[4, 3, 2].map((r) => (
          <label key={r} className="flex items-center gap-2 py-1 cursor-pointer">
            <Checkbox checked={minRating === r} onCheckedChange={(c) => setMinRating(c ? r : 0)} />
            <span className="flex items-center gap-1 text-sm">{r}+ <Star className="h-3 w-3 fill-accent text-accent" /></span>
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 lg:pt-24">
        <div className="container mx-auto px-4 lg:px-8 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link to="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <span className="text-foreground">{categoryName}</span>
          </nav>

          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">{categoryName}</h1>
              <p className="text-muted-foreground mt-1">{filtered.length} products available for rent</p>
            </div>
            <div className="flex items-center gap-3">
              <Select value={selectedCity} onValueChange={setSelectedCity}>
                <SelectTrigger className="w-[150px]"><SelectValue placeholder="City" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cities</SelectItem>
                  {cities.map((city) => (
                    <SelectItem key={city} value={city}>{city}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="lg:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm"><Filter className="h-4 w-4 mr-2" />Filters</Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80">
                    <h2 className="text-lg font-semibold mb-6">Filters</h2>
                    <FilterSidebar />
                  </SheetContent>
                </Sheet>
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]"><SlidersHorizontal className="h-4 w-4 mr-2" /><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="popularity">Popularity</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-8">
            {/* Desktop Filter */}
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="bg-card rounded-lg border border-border p-6 sticky top-28">
                <h2 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2"><Filter className="h-5 w-5" /> Filters</h2>
                <FilterSidebar />
              </div>
            </aside>

            {/* Product Grid */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((product, i) => (
                <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow group">
                  <Link to={`/product/${product.id}`} className="block">
                    <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      {product.badge && <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">{product.badge}</Badge>}
                      <Badge className={`absolute top-3 right-3 ${product.stock > 10 ? "bg-green-100 text-green-800" : product.stock > 3 ? "bg-yellow-100 text-yellow-800" : product.stock > 0 ? "bg-red-100 text-red-800" : "bg-gray-100 text-gray-800"}`}>
                        {product.stock > 10 ? "In Stock" : product.stock > 3 ? "Few Left" : product.stock > 0 ? `Only ${product.stock} left` : "Out of Stock"}
                      </Badge>
                    </div>
                  </Link>
                  <div className="p-4">
                    <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
                    <Link to={`/product/${product.id}`}><h3 className="font-semibold text-foreground hover:text-accent transition-colors">{product.name}</h3></Link>
                    <div className="flex items-center gap-1 mt-2">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-xs text-muted-foreground">({product.reviews})</span>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div>
                        <span className="text-lg font-bold text-foreground">₹{product.pricePerMonth}</span>
                        <span className="text-sm text-muted-foreground">/mo</span>
                        {product.originalPrice > product.pricePerMonth && (
                          <span className="text-xs text-muted-foreground line-through ml-2">₹{product.originalPrice}</span>
                        )}
                      </div>
                      <Button size="sm" onClick={(e) => { e.preventDefault(); handleAddToCart(product); }} className="bg-accent text-accent-foreground hover:bg-accent/90">
                        <ShoppingCart className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Deposit: ₹{product.deposit}</p>
                  </div>
                </motion.div>
              ))}
              {filtered.length === 0 && (
                <div className="col-span-full text-center py-16">
                  <p className="text-xl text-muted-foreground">No products found matching your filters.</p>
                  <Button variant="outline" className="mt-4" onClick={() => { setPriceRange([0, 1500]); setMinRating(0); setSelectedTenures([]); setSelectedCity("all"); }}>Clear Filters</Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CategoryPage;
