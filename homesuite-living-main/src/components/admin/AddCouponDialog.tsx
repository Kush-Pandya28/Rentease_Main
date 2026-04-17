import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

interface Props { open: boolean; onOpenChange: (open: boolean) => void; }

const AddCouponDialog = ({ open, onOpenChange }: Props) => {
  const [form, setForm] = useState({ code: "", discount: "", maxDiscount: "", minOrder: "", maxUses: "", validUntil: "" });
  const update = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.code || !form.discount) { toast({ title: "Code and discount are required", variant: "destructive" }); return; }
    toast({ title: "Coupon created!", description: `Coupon "${form.code.toUpperCase()}" is now active.` });
    setForm({ code: "", discount: "", maxDiscount: "", minOrder: "", maxUses: "", validUntil: "" });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add New Coupon</DialogTitle>
          <DialogDescription>Create a discount coupon for customers.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><Label>Coupon Code *</Label><Input value={form.code} onChange={e => update("code", e.target.value.toUpperCase())} placeholder="e.g. SUMMER25" required maxLength={20} /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><Label>Discount % *</Label><Input type="number" value={form.discount} onChange={e => update("discount", e.target.value)} placeholder="20" required min={1} max={100} /></div>
            <div><Label>Max Discount (₹)</Label><Input type="number" value={form.maxDiscount} onChange={e => update("maxDiscount", e.target.value)} placeholder="500" min={0} /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><Label>Min Order (₹)</Label><Input type="number" value={form.minOrder} onChange={e => update("minOrder", e.target.value)} placeholder="300" min={0} /></div>
            <div><Label>Max Uses</Label><Input type="number" value={form.maxUses} onChange={e => update("maxUses", e.target.value)} placeholder="0 = unlimited" min={0} /></div>
          </div>
          <div><Label>Valid Until</Label><Input type="date" value={form.validUntil} onChange={e => update("validUntil", e.target.value)} /></div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">Create Coupon</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddCouponDialog;
