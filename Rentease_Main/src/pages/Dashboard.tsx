import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Package, CreditCard, Wrench, RotateCcw, MessageSquare, LogOut, User, FileText, ArrowRightLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";
import { mockOrders, mockMaintenanceRequests, mockPaymentHistory } from "@/data/mockData";

import { toast } from "@/hooks/use-toast";
import MaintenanceRequestDialog from "@/components/dashboard/MaintenanceRequestDialog";

import ReturnRequestDialog from "@/components/dashboard/ReturnRequestDialog";
import InvoiceDialog from "@/components/dashboard/InvoiceDialog";
import UpgradeSwapDialog from "@/components/dashboard/UpgradeSwapDialog";

const statusColors: Record<string, string> = {
  active: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  delivered: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
  returned: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300",
  in_progress: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
  resolved: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  paid: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
};

const Dashboard = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [placedOrders, setPlacedOrders] = useState<typeof mockOrders>([]);
  const [maintenanceOpen, setMaintenanceOpen] = useState(false);

  const [returnOpen, setReturnOpen] = useState(false);
  const [returnOrder, setReturnOrder] = useState<{ id: string; items: string[] }>({ id: "", items: [] });
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(mockPaymentHistory[0]);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [upgradeItem, setUpgradeItem] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("rentease_orders");
      if (!saved) {
        setPlacedOrders([]);
        return;
      }
      const parsed = JSON.parse(saved);
      const all = Array.isArray(parsed) ? parsed : [];
      // Filter: show only this user's orders
      const myOrders = all.filter(
        (order: any) =>
          order.userId === user?.id || order.userEmail === user?.email
      );
      setPlacedOrders(myOrders);
    } catch {
      setPlacedOrders([]);
    }
  }, [user]);

  if (!isAuthenticated) return <Navigate to="/login" />;

  // Show only this user's placed orders (no mock data mixed in)
  const allOrders = placedOrders;

  const handleReturn = (order: typeof mockOrders[0]) => {
    setReturnOrder({ id: order.id, items: order.items });
    setReturnOpen(true);
  };

  const handleInvoice = (payment: typeof mockPaymentHistory[0]) => {
    setSelectedPayment(payment);
    setInvoiceOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 lg:pt-24">
        <div className="container mx-auto px-4 lg:px-8 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">My Dashboard</h1>
              <p className="text-muted-foreground mt-1">Welcome back, {user?.name}!</p>
            </div>
            <Button variant="outline" onClick={() => { logout(); toast({ title: "Logged out" }); }}><LogOut className="h-4 w-4 mr-2" /> Logout</Button>
          </div>

          {/* Profile Card */}
          <div className="bg-card border border-border rounded-lg p-6 mb-8 flex items-center gap-4">
            <div className="h-16 w-16 bg-accent/20 rounded-full flex items-center justify-center"><User className="h-8 w-8 text-accent" /></div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">{user?.name}</h2>
              <p className="text-sm text-muted-foreground">{user?.email}</p>
              <p className="text-sm text-muted-foreground">{user?.city} • {user?.phone}</p>
            </div>
          </div>

          <Tabs defaultValue="rentals" className="space-y-6">
            <TabsList className="w-full flex flex-wrap h-auto gap-1 bg-muted p-1 rounded-lg">
              <TabsTrigger value="rentals" className="flex-1 min-w-[120px]"><Package className="h-4 w-4 mr-1" /> Rentals</TabsTrigger>
              <TabsTrigger value="payments" className="flex-1 min-w-[120px]"><CreditCard className="h-4 w-4 mr-1" /> Payments</TabsTrigger>
              <TabsTrigger value="maintenance" className="flex-1 min-w-[120px]"><Wrench className="h-4 w-4 mr-1" /> Maintenance</TabsTrigger>

            </TabsList>

            {/* Active Rentals */}
            <TabsContent value="rentals">
              <div className="space-y-4">
                {allOrders.length === 0 && (
                  <div className="bg-card border border-border rounded-lg p-10 text-center">
                    <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">No Orders Yet</h3>
                    <p className="text-muted-foreground mb-4">You haven't placed any rental orders yet. Browse our catalog to get started!</p>
                    <Link to="/products">
                      <Button variant="default" className="bg-accent text-accent-foreground hover:bg-accent/90">Browse Products</Button>
                    </Link>
                  </div>
                )}
                {allOrders.map((order) => (
                  <div key={order.id} className="bg-card border border-border rounded-lg p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-sm font-semibold text-foreground">{order.id}</span>
                        <Badge className={statusColors[order.status]}>{order.status}</Badge>
                      </div>
                      <span className="text-sm text-muted-foreground">{order.date}</span>
                    </div>
                    <div className="text-sm text-muted-foreground mb-2">{order.items.join(", ")}</div>
                    <div className="flex items-center justify-between">
                      <div className="text-sm"><span className="text-muted-foreground">Monthly: </span><span className="font-semibold">₹{order.totalMonthly}</span></div>
                      <div className="flex gap-2">
                        {order.status === "active" && <Button size="sm" variant="outline" onClick={() => handleReturn(order)}>Request Return</Button>}
                        {order.status === "active" && <Button size="sm" variant="outline" onClick={() => toast({ title: "Rental extended!", description: "Your rental has been extended by 3 months." })}>Extend Rental</Button>}
                        {order.status === "active" && order.items.map((item) => (
                          <Button key={item} size="sm" variant="outline" onClick={() => { setUpgradeItem(item); setUpgradeOpen(true); }}>
                            <ArrowRightLeft className="h-3 w-3 mr-1" /> Swap
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Payments */}
            <TabsContent value="payments">
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead><tr className="border-b border-border bg-muted/50"><th className="text-left p-4 font-medium text-muted-foreground">Payment ID</th><th className="text-left p-4 font-medium text-muted-foreground">Date</th><th className="text-left p-4 font-medium text-muted-foreground">Amount</th><th className="text-left p-4 font-medium text-muted-foreground">Method</th><th className="text-left p-4 font-medium text-muted-foreground">Status</th><th className="text-left p-4 font-medium text-muted-foreground">Invoice</th></tr></thead>
                    <tbody>
                      {mockPaymentHistory.map((p) => (
                        <tr key={p.id} className="border-b border-border last:border-0">
                          <td className="p-4 font-mono">{p.id}</td><td className="p-4">{p.date}</td><td className="p-4 font-semibold">₹{p.amount}</td><td className="p-4">{p.method}</td>
                          <td className="p-4"><Badge className={statusColors[p.status]}>{p.status}</Badge></td>
                          <td className="p-4"><Button size="sm" variant="ghost" onClick={() => handleInvoice(p)}><FileText className="h-4 w-4" /></Button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </TabsContent>

            {/* Maintenance */}
            <TabsContent value="maintenance">
              <div className="space-y-4">
                {mockMaintenanceRequests.map((req) => (
                  <div key={req.id} className="bg-card border border-border rounded-lg p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-foreground">{req.product}</span>
                      <Badge className={statusColors[req.status]}>{req.status.replace("_", " ")}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{req.description}</p>
                    <p className="text-xs text-muted-foreground mt-2">Raised on {req.createdAt} • Priority: {req.priority}</p>
                  </div>
                ))}
                <Button variant="outline" onClick={() => setMaintenanceOpen(true)}>
                  <Wrench className="h-4 w-4 mr-2" /> Raise New Request
                </Button>
              </div>
            </TabsContent>


          </Tabs>
        </div>
      </main>
      <Footer />

      <MaintenanceRequestDialog open={maintenanceOpen} onOpenChange={setMaintenanceOpen} />

      <ReturnRequestDialog open={returnOpen} onOpenChange={setReturnOpen} orderId={returnOrder.id} items={returnOrder.items} />
      <InvoiceDialog open={invoiceOpen} onOpenChange={setInvoiceOpen} payment={selectedPayment} />
      <UpgradeSwapDialog open={upgradeOpen} onOpenChange={setUpgradeOpen} currentItem={upgradeItem} />
    </div>
  );
};

export default Dashboard;
