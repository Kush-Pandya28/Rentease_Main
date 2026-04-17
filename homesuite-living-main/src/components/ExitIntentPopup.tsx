import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Gift } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const ExitIntentPopup = () => {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const shown = sessionStorage.getItem("exitPopupShown");
    if (shown) return;

    const handler = (e: MouseEvent) => {
      if (e.clientY <= 5) {
        setOpen(true);
        sessionStorage.setItem("exitPopupShown", "true");
        document.removeEventListener("mouseleave", handler);
      }
    };
    document.addEventListener("mouseleave", handler);
    return () => document.removeEventListener("mouseleave", handler);
  }, []);

  const handleClaim = () => {
    if (!email.trim()) { toast({ title: "Please enter your email", variant: "destructive" }); return; }
    toast({ title: "🎉 Coupon FLAT15 applied!", description: "Use code FLAT15 at checkout for 15% off your first rental." });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-sm text-center">
        <DialogHeader className="items-center">
          <Gift className="h-12 w-12 text-accent mx-auto mb-2" />
          <DialogTitle className="text-xl">Wait! Don't leave yet 🎁</DialogTitle>
          <DialogDescription>Get 15% OFF on your first rental. Enter your email to claim the discount.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <Input type="email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} className="text-center" />
          <Button onClick={handleClaim} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Claim 15% Discount</Button>
          <button onClick={() => setOpen(false)} className="text-xs text-muted-foreground hover:underline">No thanks, I'll pay full price</button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ExitIntentPopup;
