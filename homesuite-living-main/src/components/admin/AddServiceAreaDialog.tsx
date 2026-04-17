import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

interface Props { open: boolean; onOpenChange: (open: boolean) => void; }

const AddServiceAreaDialog = ({ open, onOpenChange }: Props) => {
  const [form, setForm] = useState({ city: "", state: "", pincode: "", deliveryFee: "" });
  const update = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.city || !form.state || !form.pincode) { toast({ title: "Please fill all required fields", variant: "destructive" }); return; }
    toast({ title: "Service area added!", description: `${form.city}, ${form.state} is now a service area.` });
    setForm({ city: "", state: "", pincode: "", deliveryFee: "" });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Service Area</DialogTitle>
          <DialogDescription>Expand delivery coverage to a new area.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><Label>City *</Label><Input value={form.city} onChange={e => update("city", e.target.value)} placeholder="e.g. Jaipur" required maxLength={50} /></div>
            <div><Label>State *</Label><Input value={form.state} onChange={e => update("state", e.target.value)} placeholder="e.g. Rajasthan" required maxLength={50} /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><Label>Pincode *</Label><Input value={form.pincode} onChange={e => update("pincode", e.target.value)} placeholder="302001" required maxLength={6} /></div>
            <div><Label>Delivery Fee (₹)</Label><Input type="number" value={form.deliveryFee} onChange={e => update("deliveryFee", e.target.value)} placeholder="0 = Free" min={0} /></div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">Add Area</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddServiceAreaDialog;
