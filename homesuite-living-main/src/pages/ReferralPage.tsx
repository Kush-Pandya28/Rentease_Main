import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Gift, Users, TrendingUp, Share2, Check } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

const ReferralPage = () => {
  const { user, isAuthenticated } = useAuth();
  const [copied, setCopied] = useState(false);

  if (!isAuthenticated) return <Navigate to="/login" />;

  const referralCode = `RENT${user?.name?.replace(/\s/g, "").toUpperCase().slice(0, 4)}${Math.floor(Math.random() * 1000).toString().padStart(3, "0")}`;

  const stats = [
    { label: "Referrals Sent", value: 12, icon: Share2, color: "text-blue-500" },
    { label: "Successful Signups", value: 5, icon: Users, color: "text-green-500" },
    { label: "Rewards Earned", value: "₹2,500", icon: TrendingUp, color: "text-accent" },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    toast({ title: "Copied!", description: "Referral code copied to clipboard." });
    setTimeout(() => setCopied(false), 2000);
  };

  const shareWhatsApp = () => {
    window.open(`https://wa.me/?text=Hey! Use my referral code *${referralCode}* on RentEase and get 10%25 off your first rental! 🎉 https://rentease.in`, "_blank");
  };

  const shareEmail = () => {
    window.open(`mailto:?subject=Get 10% off on RentEase!&body=Hey! Use my referral code ${referralCode} on RentEase and get 10%25 off your first rental! Visit https://rentease.in`, "_blank");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 lg:pt-24">
        <div className="container mx-auto px-4 lg:px-8 py-8 max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-accent/10 mb-4">
                <Gift className="h-8 w-8 text-accent" />
              </div>
              <h1 className="text-3xl font-bold text-foreground">Refer & Earn</h1>
              <p className="text-muted-foreground mt-2 max-w-md mx-auto">
                Share your referral code with friends. They get 10% off their first rental, and you earn ₹500 for every successful referral!
              </p>
            </div>

            {/* Referral Code Card */}
            <Card className="p-6 mb-8 text-center border-2 border-accent/20 bg-accent/5">
              <p className="text-sm text-muted-foreground mb-2">Your Referral Code</p>
              <div className="flex items-center justify-center gap-3">
                <span className="text-3xl font-bold font-mono tracking-widest text-foreground">{referralCode}</span>
                <Button variant="outline" size="icon" onClick={handleCopy}>
                  {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {stats.map((stat) => (
                <Card key={stat.label} className="p-5 text-center">
                  <stat.icon className={`h-6 w-6 mx-auto mb-2 ${stat.color}`} />
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </Card>
              ))}
            </div>

            {/* Share Buttons */}
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Share with Friends</h2>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button onClick={shareWhatsApp} className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                  Share via WhatsApp
                </Button>
                <Button onClick={shareEmail} variant="outline" className="flex-1">
                  Share via Email
                </Button>
                <Button onClick={handleCopy} variant="outline" className="flex-1">
                  <Copy className="h-4 w-4 mr-2" /> Copy Code
                </Button>
              </div>
            </Card>

            {/* How it works */}
            <div className="mt-10">
              <h2 className="text-xl font-semibold text-foreground mb-6 text-center">How It Works</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { step: "1", title: "Share Your Code", desc: "Send your unique referral code to friends via WhatsApp, email, or social media." },
                  { step: "2", title: "Friend Signs Up", desc: "Your friend signs up on RentEase and applies your code during checkout." },
                  { step: "3", title: "Both Earn Rewards", desc: "Your friend gets 10% off and you earn ₹500 credited to your account." },
                ].map((item) => (
                  <div key={item.step} className="text-center">
                    <div className="h-10 w-10 rounded-full bg-accent text-accent-foreground font-bold flex items-center justify-center mx-auto mb-3">{item.step}</div>
                    <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ReferralPage;
