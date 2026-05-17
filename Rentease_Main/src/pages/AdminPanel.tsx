import { useState, useEffect } from "react";
import { Navigate, Link } from "react-router-dom";
import { BarChart3, Package, ShoppingCart, Users, MapPin, AlertTriangle, LogOut, Home, Menu, X, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/contexts/AuthContext";
import { allProducts, mockAdminStats, mockAdminOrders, mockServiceAreas, mockMaintenanceRequests } from "@/data/mockData";
import { toast } from "@/hooks/use-toast";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import AddProductDialog from "@/components/admin/AddProductDialog";
import EditProductDialog from "@/components/admin/EditProductDialog";
import type { Product } from "@/data/mockData";

import AddServiceAreaDialog from "@/components/admin/AddServiceAreaDialog";

const COLORS = ["hsl(142, 71%, 45%)", "hsl(217, 91%, 60%)", "hsl(45, 93%, 47%)", "hsl(0, 0%, 55%)"];

const navItems = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "inventory", label: "Inventory", icon: Package },
  { id: "orders", label: "Orders", icon: ShoppingCart },
  { id: "customers", label: "Customers", icon: Users },

  { id: "areas", label: "Service Areas", icon: MapPin },
  { id: "maintenance", label: "Maintenance", icon: Wrench },
  { id: "claims", label: "Damage Claims", icon: AlertTriangle },
];

const AdminPanel = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [addProductOpen, setAddProductOpen] = useState(false);
  const [editProductOpen, setEditProductOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);

  const [addAreaOpen, setAddAreaOpen] = useState(false);
  const [registeredUsers, setRegisteredUsers] = useState<{ id: string; name: string; email: string; phone: string; city: string; role: string }[]>([]);
  const [allOrders, setAllOrders] = useState(mockAdminOrders as any[]);
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("all");

  // Base mock user (always present)
  const BASE_USERS = [
    { id: "u1", name: "Ananya Verma", email: "ananya@example.com", phone: "9876543210", city: "Bangalore", role: "user", joinedDate: "2026-01-10" },
  ];

  useEffect(() => {
    // Load registered users
    try {
      const stored = JSON.parse(localStorage.getItem("rentease_registered") || "[]");
      setRegisteredUsers(stored);
    } catch {
      setRegisteredUsers([]);
    }

    // Load real placed orders from localStorage and merge with mock orders
    try {
      const rawOrders = JSON.parse(localStorage.getItem("rentease_orders") || "[]");
      const registeredRaw = JSON.parse(localStorage.getItem("rentease_registered") || "[]");
      // Build a lookup map: email -> user info
      const MOCK_USERS = [
        { name: "Ananya Verma", email: "ananya@example.com", city: "Bangalore" },
        { name: "Admin User", email: "admin@rentease.com", city: "Mumbai" },
      ];
      const allUsersLookup = new Map<string, { name: string; city: string }>();
      [...MOCK_USERS, ...registeredRaw].forEach((u: any) => {
        if (u.email) allUsersLookup.set(u.email, { name: u.name || "Customer", city: u.city || "—" });
      });

      if (Array.isArray(rawOrders) && rawOrders.length > 0) {
        const converted = rawOrders.map((o: any, i: number) => {
          const userInfo = allUsersLookup.get(o.userEmail) || { name: "Customer", city: "—" };
          return {
            id: o.id || `ORD-LIVE-${i + 1}`,
            customer: userInfo.name,
            email: o.userEmail || "",
            city: userInfo.city,
            items: Array.isArray(o.items) ? o.items.length : (o.items || 1),
            total: o.totalMonthly || o.total || 0,
            deposit: o.totalDeposit || 0,
            status: o.status || "pending",
            date: o.date || new Date().toISOString().split("T")[0],
          };
        });
        // Merge: avoid duplicate IDs
        const mockIds = new Set(mockAdminOrders.map(o => o.id));
        const newOrders = converted.filter((o: any) => !mockIds.has(o.id));
        setAllOrders([...newOrders, ...mockAdminOrders]);
      }
    } catch {
      // keep mockAdminOrders as fallback
    }
  }, []);

  // orders state for status editing — derived from allOrders
  const [orderStatuses, setOrderStatuses] = useState<Record<string, string>>({});
  const orders = allOrders.map(o => ({
    ...o,
    status: orderStatuses[o.id] ?? o.status,
  }));

  // Merge base users + registered users (avoid email duplicates)
  const allRegisteredEmails = new Set(registeredUsers.map((u: any) => u.email));
  const allCustomers = [
    ...BASE_USERS.filter(u => !allRegisteredEmails.has(u.email)),
    ...registeredUsers.map((u: any, i: number) => ({ ...u, joinedDate: u.joinedDate || new Date(parseInt(u.id.replace("u", "")) || Date.now()).toISOString().split("T")[0] || `2026-0${(i % 3) + 1}-${(i + 10).toString().padStart(2, "0")}` })),
  ];

  const handleStatusChange = (orderId: string, newStatus: string) => {
    setOrderStatuses(prev => ({ ...prev, [orderId]: newStatus }));
    toast({ title: "Status Updated", description: `Order ${orderId} marked as ${newStatus}.` });
  };

  // maintenance status editing
  const [maintenanceStatuses, setMaintenanceStatuses] = useState<Record<string, string>>({});
  const handleMaintenanceStatusChange = (reqId: string, newStatus: string) => {
    setMaintenanceStatuses(prev => ({ ...prev, [reqId]: newStatus }));
    toast({ title: "Status Updated", description: `Maintenance ${reqId} marked as ${newStatus.replace("_", " ")}.` });
  };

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

              {/* Latest Orders */}
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="p-4 border-b border-border flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">Latest Orders</h3>
                  <button onClick={() => setActiveTab("orders")} className="text-xs text-accent hover:underline font-medium">View All →</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        <th className="text-left p-3 font-medium text-muted-foreground">Order ID</th>
                        <th className="text-left p-3 font-medium text-muted-foreground">Customer</th>
                        <th className="text-left p-3 font-medium text-muted-foreground">City</th>
                        <th className="text-left p-3 font-medium text-muted-foreground">Monthly</th>
                        <th className="text-left p-3 font-medium text-muted-foreground">Date</th>
                        <th className="text-left p-3 font-medium text-muted-foreground">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...orders]
                        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                        .map((o) => (
                        <tr key={o.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                          <td className="p-3 font-mono font-semibold text-accent">{o.id}</td>
                          <td className="p-3">
                            <div className="font-medium">{o.customer}</div>
                            <div className="text-xs text-muted-foreground">{o.email}</div>
                          </td>
                          <td className="p-3 text-muted-foreground">{o.city}</td>
                          <td className="p-3 font-semibold">₹{o.total}</td>
                          <td className="p-3 text-muted-foreground">{o.date}</td>
                          <td className="p-3">
                            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                              o.status === "active" ? "bg-green-100 text-green-800" :
                              o.status === "pending" ? "bg-yellow-100 text-yellow-800" :
                              o.status === "delivered" ? "bg-blue-100 text-blue-800" :
                              "bg-gray-100 text-gray-800"
                            }`}>{o.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Latest Customers */}
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="p-4 border-b border-border flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">Latest Customers</h3>
                  <button onClick={() => setActiveTab("customers")} className="text-xs text-accent hover:underline font-medium">View All →</button>
                </div>
                <div className="overflow-x-auto">
                  {allCustomers.filter(u => u.role !== "admin").length === 0 ? (
                    <p className="p-6 text-center text-sm text-muted-foreground">No registered customers yet.</p>
                  ) : (
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border bg-muted/50">
                          <th className="text-left p-3 font-medium text-muted-foreground">Customer</th>
                          <th className="text-left p-3 font-medium text-muted-foreground">Phone</th>
                          <th className="text-left p-3 font-medium text-muted-foreground">City</th>
                          <th className="text-left p-3 font-medium text-muted-foreground">Joined</th>
                        </tr>
                      </thead>
                      <tbody>
                        {allCustomers
                          .filter(u => u.role !== "admin")
                          .slice(0, 5)
                          .map((c) => (
                          <tr key={c.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                            <td className="p-3">
                              <div className="flex items-center gap-2">
                                <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center text-xs font-bold text-accent shrink-0">
                                  {c.name.split(" ").map((n: string) => n[0]).join("").slice(0, 2)}
                                </div>
                                <div>
                                  <div className="font-medium">{c.name}</div>
                                  <div className="text-xs text-muted-foreground">{c.email}</div>
                                </div>
                              </div>
                            </td>
                            <td className="p-3 text-muted-foreground">{c.phone || "—"}</td>
                            <td className="p-3 text-muted-foreground">{c.city || "—"}</td>
                            <td className="p-3 text-muted-foreground">{(c as any).joinedDate || "—"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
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
                  <thead><tr className="border-b border-border bg-muted/50"><th className="text-left p-3 font-medium text-muted-foreground">Product</th><th className="text-left p-3 font-medium text-muted-foreground">Category</th><th className="text-left p-3 font-medium text-muted-foreground">Rent/mo</th><th className="text-left p-3 font-medium text-muted-foreground">Deposit</th><th className="text-left p-3 font-medium text-muted-foreground">Stock</th><th className="text-left p-3 font-medium text-muted-foreground">Actions</th></tr></thead>
                  <tbody>{allProducts.map((p) => (
                    <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                      <td className="p-3 font-medium">{p.name}</td><td className="p-3 text-muted-foreground">{p.category}</td><td className="p-3">₹{p.pricePerMonth}</td><td className="p-3">₹{p.deposit}</td><td className="p-3">{p.stock}</td>
                      <td className="p-3"><Button size="sm" variant="outline" onClick={() => { setEditProduct(p); setEditProductOpen(true); }}>Edit</Button></td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "orders" && (() => {
            const filteredOrders = orders.filter((o) => {
              const matchesStatus = orderStatusFilter === "all" || o.status === orderStatusFilter;
              const searchLower = orderSearch.toLowerCase();
              const matchesSearch = !orderSearch || o.id.toLowerCase().includes(searchLower) || o.customer.toLowerCase().includes(searchLower) || (o.email || "").toLowerCase().includes(searchLower) || (o.city || "").toLowerCase().includes(searchLower);
              return matchesStatus && matchesSearch;
            });
            return (
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-4 flex items-center gap-3 border-b border-border">
                <Input placeholder="Search orders..." className="max-w-xs" value={orderSearch} onChange={(e) => setOrderSearch(e.target.value)} />
                <Select value={orderStatusFilter} onValueChange={setOrderStatusFilter}><SelectTrigger className="w-[150px]"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All Status</SelectItem><SelectItem value="active">Active</SelectItem><SelectItem value="pending">Pending</SelectItem><SelectItem value="delivered">Delivered</SelectItem><SelectItem value="returned">Returned</SelectItem></SelectContent></Select>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-border bg-muted/50"><th className="text-left p-3">Order ID</th><th className="text-left p-3">Customer</th><th className="text-left p-3">Items</th><th className="text-left p-3">Monthly</th><th className="text-left p-3">Status</th><th className="text-left p-3">City</th><th className="text-left p-3">Date</th></tr></thead>
                  <tbody>{filteredOrders.map((o) => (
                    <tr key={o.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                      <td className="p-3 font-mono font-semibold">{o.id}</td><td className="p-3">{o.customer}</td><td className="p-3">{o.items}</td><td className="p-3">₹{o.total}</td>
                      <td className="p-3">
                        <select 
                          value={o.status} 
                          onChange={(e) => handleStatusChange(o.id, e.target.value)}
                          className={`text-xs font-semibold px-2.5 py-1 rounded-full border-0 outline-none cursor-pointer appearance-none text-center ${
                            o.status === "active" ? "bg-green-100 text-green-800" : 
                            o.status === "pending" ? "bg-yellow-100 text-yellow-800" : 
                            o.status === "delivered" ? "bg-blue-100 text-blue-800" : 
                            "bg-gray-100 text-gray-800"
                          }`}
                        >
                          <option value="active">active</option>
                          <option value="pending">pending</option>
                          <option value="delivered">delivered</option>
                          <option value="returned">returned</option>
                        </select>
                      </td>
                      <td className="p-3">{o.city}</td><td className="p-3">{o.date}</td>
                    </tr>
                  ))}</tbody>
                </table>
              </div>
            </div>
            );
          })()}

          {activeTab === "customers" && (
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Customer Management</h3>
                <span className="text-sm text-muted-foreground">{allCustomers.filter(u => u.role !== "admin").length} users registered</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-border bg-muted/50">
                    <th className="text-left p-3">Customer</th>
                    <th className="text-left p-3">Phone</th>
                    <th className="text-left p-3">City</th>
                    <th className="text-left p-3">Joined</th>
                    <th className="text-left p-3">Role</th>
                  </tr></thead>
                  <tbody>
                    {allCustomers.filter(u => u.role !== "admin").length === 0 ? (
                      <tr><td colSpan={5} className="p-6 text-center text-muted-foreground">No registered users yet.</td></tr>
                    ) : (
                      allCustomers
                        .filter(u => u.role !== "admin")
                        .map((u) => (
                        <tr key={u.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center text-xs font-bold text-accent shrink-0">
                                {u.name.split(" ").map((n: string) => n[0]).join("").slice(0, 2)}
                              </div>
                              <div>
                                <div className="font-medium">{u.name}</div>
                                <div className="text-xs text-muted-foreground">{u.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="p-3 text-muted-foreground">{u.phone || "—"}</td>
                          <td className="p-3 text-muted-foreground">{u.city || "—"}</td>
                          <td className="p-3 text-muted-foreground">{(u as any).joinedDate || "—"}</td>
                          <td className="p-3">
                            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-100 text-blue-800">User</span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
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
                  <tbody>{mockMaintenanceRequests.map((r) => {
                    const currentStatus = maintenanceStatuses[r.id] ?? r.status;
                    return (
                    <tr key={r.id} className="border-b border-border last:border-0 hover:bg-muted/50">
                      <td className="p-3 font-mono">{r.id}</td><td className="p-3 font-medium">{r.product}</td><td className="p-3 text-muted-foreground max-w-[200px] truncate">{r.description}</td>
                      <td className="p-3"><Badge className={r.priority === "high" ? "bg-red-100 text-red-800" : r.priority === "medium" ? "bg-yellow-100 text-yellow-800" : "bg-blue-100 text-blue-800"}>{r.priority}</Badge></td>
                      <td className="p-3">
                        <select
                          value={currentStatus}
                          onChange={(e) => handleMaintenanceStatusChange(r.id, e.target.value)}
                          className={`text-xs font-semibold px-2.5 py-1 rounded-full border-0 outline-none cursor-pointer appearance-none text-center ${
                            currentStatus === "resolved" ? "bg-green-100 text-green-800" :
                            currentStatus === "pending" ? "bg-yellow-100 text-yellow-800" :
                            "bg-orange-100 text-orange-800"
                          }`}
                        >
                          <option value="in_progress">in progress</option>
                          <option value="pending">pending</option>
                          <option value="resolved">resolved</option>
                        </select>
                      </td>
                      <td className="p-3">{r.createdAt}</td>
                      <td className="p-3">{currentStatus !== "resolved" && <Button size="sm" variant="outline" onClick={() => handleMaintenanceStatusChange(r.id, "resolved")}>Resolve</Button>}</td>
                    </tr>
                    );
                  })}</tbody>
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
      <EditProductDialog open={editProductOpen} onOpenChange={setEditProductOpen} product={editProduct} />
      <AddServiceAreaDialog open={addAreaOpen} onOpenChange={setAddAreaOpen} />
    </div>
  );
};

export default AdminPanel;
