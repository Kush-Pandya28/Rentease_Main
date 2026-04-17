import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Printer } from "lucide-react";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  payment: { id: string; date: string; amount: number; method: string; orderId: string };
}

const InvoiceDialog = ({ open, onOpenChange, payment }: Props) => {
  const handlePrint = () => window.print();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg print:shadow-none print:border-none">
        <DialogHeader>
          <DialogTitle>Invoice</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 text-sm" id="invoice-content">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-xl font-bold text-foreground">Rent<span className="text-accent">Ease</span></h2>
              <p className="text-muted-foreground text-xs">Furniture & Appliance Rentals</p>
            </div>
            <div className="text-right">
              <p className="font-semibold">Invoice #{payment.id}</p>
              <p className="text-muted-foreground">{payment.date}</p>
            </div>
          </div>
          <Separator />
          <div className="grid grid-cols-2 gap-4">
            <div><p className="text-muted-foreground">Order ID</p><p className="font-medium">{payment.orderId}</p></div>
            <div><p className="text-muted-foreground">Payment Method</p><p className="font-medium">{payment.method}</p></div>
            <div><p className="text-muted-foreground">Status</p><p className="font-medium text-green-600">Paid</p></div>
            <div><p className="text-muted-foreground">Date</p><p className="font-medium">{payment.date}</p></div>
          </div>
          <Separator />
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex justify-between mb-2"><span className="text-muted-foreground">Monthly Rental</span><span>₹{payment.amount}</span></div>
            <div className="flex justify-between mb-2"><span className="text-muted-foreground">GST (18%)</span><span>₹{Math.round(payment.amount * 0.18)}</span></div>
            <Separator className="my-2" />
            <div className="flex justify-between font-bold text-base"><span>Total</span><span>₹{payment.amount + Math.round(payment.amount * 0.18)}</span></div>
          </div>
          <p className="text-xs text-muted-foreground text-center">This is a computer-generated invoice and does not require a signature.</p>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Close</Button>
          <Button onClick={handlePrint} className="bg-accent text-accent-foreground hover:bg-accent/90"><Printer className="h-4 w-4 mr-2" />Print / Download PDF</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default InvoiceDialog;
