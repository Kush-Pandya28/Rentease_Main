import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

interface Props { open: boolean; onOpenChange: (open: boolean) => void; }

const AddProductDialog = ({ open, onOpenChange }: Props) => {
  const [form, setForm] = useState({ name: "", category: "", price: "", deposit: "", stock: "", description: "", city: "" });
  const update = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.category || !form.price || !form.deposit || !form.stock || !form.city) {
      toast({ title: "Please fill all required fields", variant: "destructive" }); return;
    }
    toast({ title: "Product added!", description: `"${form.name}" has been added to inventory.` });
    setForm({ name: "", category: "", price: "", deposit: "", stock: "", description: "", city: "" });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Product</DialogTitle>
          <DialogDescription>Fill in the product details below.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><Label>Product Name *</Label><Input value={form.name} onChange={e => update("name", e.target.value)} placeholder="e.g. Queen Size Bed" required maxLength={100} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><Label>Category *</Label>
              <Select value={form.category} onValueChange={v => update("category", v)}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="bedroom">Bedroom Furniture</SelectItem>
                  <SelectItem value="living-room">Living Room</SelectItem>
                  <SelectItem value="office">Office Furniture</SelectItem>
                  <SelectItem value="appliances">Appliances</SelectItem>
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
            <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">Add Product</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddProductDialog;
