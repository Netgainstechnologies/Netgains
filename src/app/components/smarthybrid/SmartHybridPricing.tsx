import { useState } from "react";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { DollarSign, Calculator, TrendingDown } from "lucide-react";

export function SmartHybridPricing() {
  const [showCalculator, setShowCalculator] = useState(false);
  const [premiumSeats, setPremiumSeats] = useState("10");
  const [totalSeats, setTotalSeats] = useState("100");
  const [savings, setSavings] = useState<number | null>(null);

  const calculateSavings = () => {
    const premium = parseInt(premiumSeats) || 0;
    const total = parseInt(totalSeats) || 0;
    const standard = total - premium;
    
    // Assumed pricing (example values)
    const premiumCost = 600; // per user per month
    const standardCost = 200; // per user per month
    
    const smartHybridCost = (premium * premiumCost) + (standard * standardCost);
    const allPremiumCost = total * premiumCost;
    const savingsAmount = allPremiumCost - smartHybridCost;
    const savingsPercent = (savingsAmount / allPremiumCost) * 100;
    
    setSavings(savingsPercent);
  };

  return (
    <>
      <section id="pricing" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute top-20 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'rgba(8, 153, 73, 0.2)' }} />
        <div className="absolute bottom-20 left-0 w-96 h-96 rounded-full opacity-10 blur-3xl" style={{ backgroundColor: 'rgba(0, 96, 180, 0.1)' }} />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <Badge style={{ backgroundColor: 'rgba(8, 153, 73, 0.1)', color: '#089949', borderColor: '#089949' }} className="border hover:bg-current mb-4">
                Pricing & Savings
              </Badge>
              <h2 className="text-4xl md:text-5xl mb-6">
                How much can you <span style={{ color: '#089949' }}>save</span>?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Pay premium for power users, standard for the rest
              </p>
            </div>

            <Card className="p-8 md:p-12 border-2 shadow-2xl bg-white" style={{ borderColor: '#089949' }}>
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-white p-6 rounded-xl border-2" style={{ borderColor: 'rgba(0, 96, 180, 0.3)' }}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-lg shadow-md" style={{ backgroundColor: '#0060b4' }}>
                      <DollarSign className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl text-gray-900">Premium Seats</h3>
                  </div>
                  <p className="text-gray-600 mb-2">
                    Executives, legal, procurement — users who need advanced features
                  </p>
                  <div className="text-3xl" style={{ color: '#0060b4' }}>₹600/user/mo</div>
                  <p className="text-sm text-gray-500 mt-1">Microsoft 365 or Google Workspace</p>
                </div>

                <div className="bg-white p-6 rounded-xl border-2" style={{ borderColor: '#089949' }}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-lg shadow-md" style={{ backgroundColor: '#089949' }}>
                      <DollarSign className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl text-gray-900">Standard Seats</h3>
                  </div>
                  <p className="text-gray-600 mb-2">
                    Rest of the team — full email, chat, and collaboration features
                  </p>
                  <div className="text-3xl" style={{ color: '#089949' }}>₹200/user/mo</div>
                  <p className="text-sm text-gray-500 mt-1">OfficeConnect Business Email</p>
                </div>
              </div>

              <div className="p-6 rounded-xl text-white mb-6" style={{ backgroundColor: '#089949' }}>
                <div className="flex items-center gap-3 mb-3">
                  <Calculator className="w-6 h-6" />
                  <h4 className="text-xl">Quick Estimate</h4>
                </div>
                <p style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                  For a company with 100 users, 10 on premium seats: You'd save approximately <span className="text-2xl">₹40,000/month</span> or <span className="text-2xl">₹4.8L/year</span>
                </p>
              </div>

              <Button 
                size="lg" 
                className="text-white hover:shadow-lg"
                style={{ backgroundColor: '#089949' }}
                onClick={() => setShowCalculator(true)}
              >
                <Calculator className="w-5 h-5 mr-2" />
                Calculate My Savings
              </Button>

              <p className="text-sm text-gray-500 text-center mt-4">
                Estimates only — final quote requires audit
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Calculator Modal */}
      <Dialog open={showCalculator} onOpenChange={setShowCalculator}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Savings Calculator</DialogTitle>
            <DialogDescription>
              Enter your numbers to see potential cost savings
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="premium-seats">Number of Premium Seats</Label>
              <Input
                id="premium-seats"
                type="number"
                placeholder="e.g., 10"
                value={premiumSeats}
                onChange={(e) => setPremiumSeats(e.target.value)}
              />
              <p className="text-xs text-gray-500">Executives, managers who need advanced features</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="total-seats">Total Number of Seats</Label>
              <Input
                id="total-seats"
                type="number"
                placeholder="e.g., 100"
                value={totalSeats}
                onChange={(e) => setTotalSeats(e.target.value)}
              />
              <p className="text-xs text-gray-500">All employees who need email</p>
            </div>

            <Button 
              className="w-full bg-green-600 hover:bg-green-700"
              onClick={calculateSavings}
            >
              Calculate Savings
            </Button>

            {savings !== null && (
              <div className="p-6 rounded-xl text-white text-center" style={{ background: 'linear-gradient(135deg, #089949 0%, #089949 100%)' }}>
                <TrendingDown className="w-12 h-12 mx-auto mb-3 opacity-80" />
                <div className="text-4xl mb-2">{savings.toFixed(0)}% savings</div>
                <p style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                  Compared to putting all users on premium seats
                </p>
                <div className="mt-4 pt-4 border-t" style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}>
                  <p className="text-sm mb-3" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                    Standard users: {parseInt(totalSeats) - parseInt(premiumSeats)}
                  </p>
                  <Button 
                    variant="secondary" 
                    className="w-full"
                    onClick={() => setShowCalculator(false)}
                  >
                    Request Detailed Quote
                  </Button>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}