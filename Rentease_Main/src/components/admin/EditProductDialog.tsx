import { useState, useEffect, useRef } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { ImagePlus, X } from "lucide-react";
import type { Product } from "@/data/mockData";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product | null;
}

const EditProductDialog = ({ open, onOpenChange, product }: Props) => {
  const [form, setForm] = useState({ name: "", category: "", price: "", deposit: "", stock: "", description: "", city: "" });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageName, setImageName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const update = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        category: product.categorySlug,
        price: String(product.pricePerMonth),
        deposit: String(product.deposit),
        stock: String(product.stock),
        description: product.description,
        city: product.city,
      });
      setImagePreview(product.image);
      setImageName("Current image");
    }
  }, [product]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast({ title: "Invalid file", description: "Please select an image file (JPG, PNG, WebP).", variant: "destructive" });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast({ title: "File too large", description: "Image must be under 5MB.", variant: "destructive" });
      return;
    }
    setImageName(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => setImagePreview(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    setImageName("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.category || !form.price || !form.deposit || !form.stock || !form.city) {
      toast({ title: "Please fill all required fields", variant: "destructive" }); return;
    }
    toast({ title: "Product updated!", description: `"${form.name}" has been updated successfully.` });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Product</DialogTitle>
          <DialogDescription>Update the product details below.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><Label>Product Name *</Label><Input value={form.name} onChange={e => update("name", e.target.value)} placeholder="e.g. Queen Size Bed" required maxLength={100} /></div>

          {/* Image Upload */}
          <div>
            <Label>Product Image</Label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
              id="edit-product-image-upload"
            />
            {!imagePreview ? (
              <label
                htmlFor="edit-product-image-upload"
                className="mt-1.5 flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-accent hover:bg-accent/5 transition-colors"
              >
                <ImagePlus className="h-8 w-8 text-muted-foreground mb-2" />
                <span className="text-sm text-muted-foreground">Click to upload image</span>
                <span className="text-xs text-muted-foreground mt-1">JPG, PNG, WebP (max 5MB)</span>
              </label>
            ) : (
              <div className="mt-1.5 relative w-full h-40 rounded-lg overflow-hidden border border-border bg-muted">
                <img src={imagePreview} alt="Preview" className="w-full h-full object-contain" />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm border border-border rounded-full p-1 hover:bg-destructive hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
                <span className="absolute bottom-2 left-2 text-xs bg-background/80 backdrop-blur-sm px-2 py-1 rounded text-muted-foreground">{imageName}</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div><Label>Category *</Label>
              <Select value={form.category} onValueChange={v => update("category", v)}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="bedroom">Bedroom Furniture</SelectItem>
                  <SelectItem value="living-room">Living Room</SelectItem>
                  <SelectItem value="office">Office Furniture</SelectItem>
                  <SelectItem value="appliances">Appliances</SelectItem>
                  <SelectItem value="furniture">Furniture</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div><Label>City *</Label>
              <Select value={form.city} onValueChange={v => update("city", v)}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {["Bangalore", "Mumbai", "Delhi", "Pune", "Hyderabad", "Chennai"].map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div><Label>Rent/mo (₹) *</Label><Input type="number" value={form.price} onChange={e => update("price", e.target.value)} placeholder="799" required min={1} /></div>
            <div><Label>Deposit (₹) *</Label><Input type="number" value={form.deposit} onChange={e => update("deposit", e.target.value)} placeholder="1500" required min={0} /></div>
            <div><Label>Stock *</Label><Input type="number" value={form.stock} onChange={e => update("stock", e.target.value)} placeholder="10" required min={0} /></div>
          </div>
          <div><Label>Description</Label><Textarea value={form.description} onChange={e => update("description", e.target.value)} placeholder="Product description..." rows={3} maxLength={500} /></div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">Save Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditProductDialog;
