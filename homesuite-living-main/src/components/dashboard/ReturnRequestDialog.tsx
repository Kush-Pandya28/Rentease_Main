import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  orderId: string;
  items: string[];
}

const ReturnRequestDialog = ({ open, onOpenChange, orderId, items }: Props) => {
  const [reason, setReason] = useState("");
  const [pickupDate, setPickupDate] = useState<Date>();
  const [details, setDetails] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason || !pickupDate) {
      toast({ title: "Please select a reason and pickup date", variant: "destructive" });
      return;
    }
    toast({ title: "Return request submitted!", description: `Pickup scheduled for ${format(pickupDate, "PPP")}. Our team will confirm the slot.` });
    setReason("");
    setPickupDate(undefined);
    setDetails("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Request Return — {orderId}</DialogTitle>
          <DialogDescription>Items: {items.join(", ")}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Reason for Return</Label>
            <Select value={reason} onValueChange={setReason}>
              <SelectTrigger><SelectValue placeholder="Select reason" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="relocation">Relocating to another city</SelectItem>
                <SelectItem value="tenure_end">Rental tenure ending</SelectItem>
                <SelectItem value="not_needed">No longer needed</SelectItem>
                <SelectItem value="quality">Quality issues</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Preferred Pickup Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !pickupDate && "text-muted-foreground")}>
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {pickupDate ? format(pickupDate, "PPP") : "Select pickup date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar mode="single" selected={pickupDate} onSelect={setPickupDate}
                  disabled={(date) => date < new Date() || date < new Date(new Date().setDate(new Date().getDate() + 2))}
                  initialFocus className={cn("p-3 pointer-events-auto")} />
              </PopoverContent>
            </Popover>
          </div>
          <div>
            <Label>Additional Details (Optional)</Label>
            <Textarea placeholder="Any specific instructions for pickup..." value={details} onChange={(e) => setDetails(e.target.value)} rows={3} maxLength={500} />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">Submit Return</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ReturnRequestDialog;
