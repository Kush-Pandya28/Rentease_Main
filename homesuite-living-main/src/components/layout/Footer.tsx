import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Twitter, Youtube, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      {/* Newsletter */}
      <div className="border-b border-primary-foreground/10">
        <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl lg:text-3xl font-bold mb-3">Stay in the Loop</h3>
            <p className="text-primary-foreground/60 mb-6">
              Get exclusive rental deals, new arrivals, and moving tips delivered to your inbox.
            </p>
            <div className="flex gap-2 max-w-md mx-auto">
              <Input
                placeholder="Enter your email"
                className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/40"
              />
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90 px-6 shrink-0">
                <Mail className="h-4 w-4 mr-2" />
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <h4 className="font-semibold text-lg mb-4">Categories</h4>
            <ul className="space-y-3 text-primary-foreground/60">
              <li><Link to="/category/furniture" className="hover:text-primary-foreground transition-colors">Furniture</Link></li>
              <li><Link to="/category/appliances" className="hover:text-primary-foreground transition-colors">Appliances</Link></li>
              <li><Link to="/category/bedroom" className="hover:text-primary-foreground transition-colors">Bedroom Packages</Link></li>
              <li><Link to="/category/living-room" className="hover:text-primary-foreground transition-colors">Living Room Packages</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-4">Company</h4>
            <ul className="space-y-3 text-primary-foreground/60">
              <li><Link to="/about" className="hover:text-primary-foreground transition-colors">About Us</Link></li>
              <li><Link to="/blog" className="hover:text-primary-foreground transition-colors">Blog</Link></li>
              <li><Link to="/careers" className="hover:text-primary-foreground transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-primary-foreground transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-4">Support</h4>
            <ul className="space-y-3 text-primary-foreground/60">
              <li><Link to="/faq" className="hover:text-primary-foreground transition-colors">FAQ</Link></li>
              <li><Link to="/delivery" className="hover:text-primary-foreground transition-colors">Delivery Info</Link></li>
              <li><Link to="/maintenance" className="hover:text-primary-foreground transition-colors">Maintenance</Link></li>
              <li><Link to="/support" className="hover:text-primary-foreground transition-colors">Help Center</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-lg mb-4">Legal</h4>
            <ul className="space-y-3 text-primary-foreground/60">
              <li><Link to="/privacy" className="hover:text-primary-foreground transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-primary-foreground transition-colors">Terms of Service</Link></li>
              <li><Link to="/rental-agreement" className="hover:text-primary-foreground transition-colors">Rental Agreement</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold">
              Rent<span className="text-accent">Ease</span>
            </span>
            <span className="text-primary-foreground/40 text-sm">© 2026 All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="text-primary-foreground/40 hover:text-primary-foreground transition-colors"><Facebook className="h-5 w-5" /></a>
            <a href="#" className="text-primary-foreground/40 hover:text-primary-foreground transition-colors"><Instagram className="h-5 w-5" /></a>
            <a href="#" className="text-primary-foreground/40 hover:text-primary-foreground transition-colors"><Twitter className="h-5 w-5" /></a>
            <a href="#" className="text-primary-foreground/40 hover:text-primary-foreground transition-colors"><Youtube className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
