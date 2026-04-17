import { useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { BarChart3, Package, ShoppingCart, Users, Tag, MapPin, AlertTriangle, LogOut, Home, Menu, X, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/contexts/AuthContext";
import { allProducts, mockAdminStats, mockAdminOrders, mockCoupons, mockServiceAreas, mockMaintenanceRequests } from "@/data/mockData";
import { toast } from "@/hooks/use-toast";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import AddProductDialog from "@/components/admin/AddProductDialog";
import AddCouponDialog from "@/components/admin/AddCouponDialog";
import AddServiceAreaDialog from "@/components/admin/AddServiceAreaDialog";

const COLORS = ["hsl(142, 71%, 45%)", "hsl(217, 91%, 60%)", "hsl(45, 93%, 47%)", "hsl(0, 0%, 55%)"];

const navItems = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "inventory", label: "Inventory", icon: Package },
  { id: "orders", label: "Orders", icon: ShoppingCart },
  { id: "customers", label: "Customers", icon: Users },
  { id: "coupons", label: "Coupons", icon: Tag },
  { id: "areas", label: "Service Areas", icon: MapPin },
  { id: "maintenance", label: "Maintenance", icon: Wrench },
  { id: "claims", label: "Damage Claims", icon: AlertTriangle },
];

const AdminPanel = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [addProductOpen, setAddProductOpen] = useState(false);
  const [addCouponOpen, setAddCouponOpen] = useState(false);
  const [addAreaOpen, setAddAreaOpen] = useState(false);

  if (!isAuthenticated) return <Navigate to="/login" />;
  if (!isAdmin) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center"><h1 className="text-2xl font-bold text-foreground">Access Denied</h1><p className="text-muted-foreground mt-2">You don't have admin privileges.</p><Button asChild className="mt-4"><Link to="/dashboard">Go to Dashboard</Link></Button></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="p-6 border-b border-border flex items-center justify-between">
          <Link to="/" className="text-xl font-bold">Rent<span className="text-accent">Ease</span> <span className="text-xs text-muted-foreground font-normal">Admin</span></Link>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(false)}><X className="h-5 w-5" /></Button>
        </div>
        <nav className="p-4 space-y-1">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => { setActiveTab(id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${activeTab === id ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
              <Icon className="h-4 w-4" />{label}
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
          <div className="flex items-center gap-3 mb-3"><div className="h-8 w-8 bg-accent/20 rounded-full flex items-center justify-center text-xs font-bold text-accent">A</div><div><p className="text-sm font-medium text-foreground">{user?.name}</p><p className="text-xs text-muted-foreground">{user?.email}</p></div></div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="flex-1" asChild><Link to="/"><Home className="h-3 w-3 mr-1" />Home</Link></Button>
            <Button variant="outline" size="sm" className="flex-1" onClick={logout}><LogOut className="h-3 w-3 mr-1" />Logout</Button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-h-screen">
        <header className="sticky top-0 z-40 bg-background border-b border-border px-6 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)}><Menu className="h-5 w-5" /></Button>
          <h1 className="text-xl font-semibold text-foreground capitalize">{activeTab === "overview" ? "Dashboard Overview" : activeTab}</h1>
        </header>

        <div className="p-6">
          {activeTab === "overview" && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[{ label: "Total Revenue", value: `₹${(mockAdminStats.totalRevenue / 1000).toFixed(0)}K`, color: "text-green-600" },
                  { label: "Active Rentals", value: mockAdminStats.activeRentals, color: "text-blue-600" },
                  { label: "Total Customers", value: mockAdminStats.totalCustomers, color: "text-accent" },
                  { label: "Pending Orders", value: mockAdminStats.pendingOrders, color: "text-yellow-600" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-card border border-border rounded-lg p-4">
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                ))}
              </div>
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="font-semibold text-foreground mb-4">Monthly Revenue</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={mockAdminStats.monthlyRevenue}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Bar dataKey="revenue" fill="hsl(39, 46%, 61%)" radius={[4, 4, 0, 0]} /></BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="bg-card border border-border rounded-lg p-6">
                  <h3 className="font-semibold text-foreground mb-4">Orders by Status</h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart><Pie data={mockAdminStats.ordersByStatus} dataKey="count" nameKey="status" cx="50%" cy="50%" outerRadius={80} label={({ status, count }) => `${status}: ${count}`}>
                      {mockAdminStats.ordersByStatus.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie><Tooltip /></PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-semibold text-foreground mb-4">Top Rented Products</h3>
                <div className="space-y-3">
                  {mockAdminStats.topProducts.map((p, i) => (
                    <div key={p.name} className="flex items-center gap-3">
                      <span className="text-sm font-bold text-muted-foreground w-6">#{i + 1}</span>
                      <div className="flex-1 bg-muted rounded-full h-3 overflow-hidden"><div className="h-full bg-accent rounded-full" style={{ width: `${(p.rentals / 50) * 100}%` }} /></div>
                      <span className="text-sm font-medium text-foreground w-32 text-right">{p.name}</span>
                      <span className="text-sm text-muted-foreground w-16 text-right">{p.rentals}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "inventory" && (
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-4 flex items-center justify-between border-b border-border">
                <Input placeholder="Search products..." className="max-w-xs" />
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => setAddProductOpen(true)}>Add Product</Button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-border bg-muted/50"><th className="text-left p-3 font-medium text-muted-foreground">Product</th><th className="text-left p-3 font-medium text-muted-foreground">Category</th><th className="text-left p-3 font-medium text-muted-foreground">Rent/mo</th><th className="text-left p-3 font-medium text-muted-foreground">Deposit</th><th className="text-left p-3 font-medium text-muted-foreground">Stock</th><th className="text-left p-3 font-medium text-muted-foreground">Rating</th><th className="text-left p-3 font-medium text-muted-foreground">Actions</th></tr></thead>
                  <tbody>{allProducts.map((p) => (
                    <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                      <td className="p-3 font-medium">{p.name}</td><td className="p-3 text-muted-foreground">{p.category}</td><td className="p-3">₹{p.pricePerMonth}</td><td className="p-3">₹{p.deposit}</td><td className="p-3">{p.stock}</td>
                      <td className="p-3">{p.rating} ★</td>
                      <td className="p-3"><Button size="sm" variant="outline" onClick={() => toast({ title: "Edit dialog", description: "Product edit form would open here with pre-filled data." })}>Edit</Button></td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "orders" && (
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-4 flex items-center gap-3 border-b border-border">
                <Input placeholder="Search orders..." className="max-w-xs" />
                <Select defaultValue="all"><SelectTrigger className="w-[150px]"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All Status</SelectItem><SelectItem value="active">Active</SelectItem><SelectItem value="pending">Pending</SelectItem><SelectItem value="delivered">Delivered</SelectItem><SelectItem value="returned">Returned</SelectItem></SelectContent></Select>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-border bg-muted/50"><th className="text-left p-3">Order ID</th><th className="text-left p-3">Customer</th><th className="text-left p-3">Items</th><th className="text-left p-3">Monthly</th><th className="text-left p-3">Status</th><th className="text-left p-3">City</th><th className="text-left p-3">Date</th></tr></thead>
                  <tbody>{mockAdminOrders.map((o) => (
                    <tr key={o.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                      <td className="p-3 font-mono font-semibold">{o.id}</td><td className="p-3">{o.customer}</td><td className="p-3">{o.items}</td><td className="p-3">₹{o.total}</td>
                      <td className="p-3"><Badge className={o.status === "active" ? "bg-green-100 text-green-800" : o.status === "pending" ? "bg-yellow-100 text-yellow-800" : o.status === "delivered" ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800"}>{o.status}</Badge></td>
                      <td className="p-3">{o.city}</td><td className="p-3">{o.date}</td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "customers" && (
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="font-semibold text-foreground mb-4">Customer Management</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-border bg-muted/50"><th className="text-left p-3">Customer</th><th className="text-left p-3">Email</th><th className="text-left p-3">City</th><th className="text-left p-3">Orders</th></tr></thead>
                  <tbody>{mockAdminOrders.map((o) => (
                    <tr key={o.id} className="border-b border-border last:border-0 hover:bg-muted/50"><td className="p-3 font-medium">{o.customer}</td><td className="p-3 text-muted-foreground">{o.email}</td><td className="p-3">{o.city}</td><td className="p-3">{o.items}</td></tr>
                  ))}</tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "coupons" && (
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-4 flex items-center justify-between border-b border-border">
                <h3 className="font-semibold text-foreground">Coupon Management</h3>
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => setAddCouponOpen(true)}>Add Coupon</Button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-border bg-muted/50"><th className="text-left p-3">Code</th><th className="text-left p-3">Discount</th><th className="text-left p-3">Max Discount</th><th className="text-left p-3">Used</th><th className="text-left p-3">Valid Until</th><th className="text-left p-3">Status</th></tr></thead>
                  <tbody>{mockCoupons.map((c) => (
                    <tr key={c.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                      <td className="p-3 font-mono font-semibold">{c.code}</td><td className="p-3">{c.discountPercent}%</td><td className="p-3">₹{c.maxDiscount}</td><td className="p-3">{c.usedCount}/{c.maxUses || "∞"}</td><td className="p-3">{c.validUntil || "No expiry"}</td>
                      <td className="p-3"><Badge className={c.active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>{c.active ? "Active" : "Inactive"}</Badge></td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "areas" && (
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-4 flex items-center justify-between border-b border-border">
                <h3 className="font-semibold text-foreground">Service Areas</h3>
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={() => setAddAreaOpen(true)}>Add Area</Button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-border bg-muted/50"><th className="text-left p-3">City</th><th className="text-left p-3">State</th><th className="text-left p-3">Pincode</th><th className="text-left p-3">Delivery Fee</th><th className="text-left p-3">Status</th></tr></thead>
                  <tbody>{mockServiceAreas.map((a) => (
                    <tr key={a.id} className="border-b border-border last:border-0 hover:bg-muted/50"><td className="p-3 font-medium">{a.city}</td><td className="p-3">{a.state}</td><td className="p-3">{a.pincode}</td><td className="p-3">{a.deliveryFee === 0 ? "Free" : `₹${a.deliveryFee}`}</td>
                      <td className="p-3"><Badge className={a.active ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>{a.active ? "Active" : "Inactive"}</Badge></td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "maintenance" && (
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-4 border-b border-border">
                <h3 className="font-semibold text-foreground">Maintenance Requests</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-border bg-muted/50"><th className="text-left p-3">ID</th><th className="text-left p-3">Product</th><th className="text-left p-3">Description</th><th className="text-left p-3">Priority</th><th className="text-left p-3">Status</th><th className="text-left p-3">Date</th><th className="text-left p-3">Actions</th></tr></thead>
                  <tbody>{mockMaintenanceRequests.map((r) => (
                    <tr key={r.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                      <td className="p-3 font-mono">{r.id}</td><td className="p-3 font-medium">{r.product}</td><td className="p-3 text-muted-foreground max-w-[200px] truncate">{r.description}</td>
                      <td className="p-3"><Badge className={r.priority === "high" ? "bg-red-100 text-red-800" : r.priority === "medium" ? "bg-yellow-100 text-yellow-800" : "bg-blue-100 text-blue-800"}>{r.priority}</Badge></td>
                      <td className="p-3"><Badge className={r.status === "resolved" ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"}>{r.status.replace("_", " ")}</Badge></td>
                      <td className="p-3">{r.createdAt}</td>
                      <td className="p-3">{r.status !== "resolved" && <Button size="sm" variant="outline" onClick={() => toast({ title: "Marked as resolved", description: `Request ${r.id} has been resolved.` })}>Resolve</Button>}</td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "claims" && (
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">Damage Claims</h3>
              <p className="text-sm text-muted-foreground">No damage claims have been filed yet. Claims will appear here when customers report product damage.</p>
            </div>
          )}
        </div>
      </main>

      <AddProductDialog open={addProductOpen} onOpenChange={setAddProductOpen} />
      <AddCouponDialog open={addCouponOpen} onOpenChange={setAddCouponOpen} />
      <AddServiceAreaDialog open={addAreaOpen} onOpenChange={setAddAreaOpen} />
    </div>
  );
};

export default AdminPanel;
