import { useState } from 'react';
import { Check, Star, Crown, Zap, Rocket } from 'lucide-react';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';

interface InvestmentPacksProps {
  onSelectPack: (pack: string) => void;
  selectedPack: string | null;
  balance: number;
  setBalance: (balance: number) => void;
}

const packs = [
  {
    id: 'starter',
    name: 'Starter Pack',
    icon: Star,
    minInvestment: 100,
    maxInvestment: 500,
    dailyReturn: 2.5,
    duration: 60,
    color: 'from-blue-500 to-cyan-500',
    features: [
      'Daily returns: 2.5%',
      '60-day duration',
      'Withdraw anytime',
      'Basic support',
      '3% referral commission',
    ],
  },
  {
    id: 'professional',
    name: 'Professional Pack',
    icon: Zap,
    minInvestment: 500,
    maxInvestment: 5000,
    dailyReturn: 5.0,
    duration: 60,
    color: 'from-purple-500 to-pink-500',
    popular: true,
    features: [
      'Daily returns: 5.0%',
      '60-day duration',
      'Withdraw anytime',
      'Priority support',
      '3% referral commission',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Pack',
    icon: Crown,
    minInvestment: 5000,
    maxInvestment: 10000,
    dailyReturn: 10.0,
    duration: 60,
    color: 'from-yellow-500 to-orange-500',
    features: [
      'Daily returns: 10.0%',
      '60-day duration',
      'Withdraw anytime',
      'VIP support',
      '3% referral commission',
      'Weekly bonus rewards',
    ],
  },
  {
    id: 'elite',
    name: 'Elite Pack',
    icon: Rocket,
    minInvestment: 10000,
    maxInvestment: 1000000,
    dailyReturn: 12.5,
    duration: 60,
    color: 'from-emerald-500 to-teal-500',
    features: [
      'Daily returns: 12.5%',
      '60-day duration',
      'Withdraw anytime',
      'Dedicated manager',
      '3% referral commission',
      'Daily bonus rewards',
      'Exclusive opportunities',
    ],
  },
];

export function InvestmentPacks({ onSelectPack, selectedPack, balance, setBalance }: InvestmentPacksProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedPackData, setSelectedPackData] = useState<typeof packs[0] | null>(null);
  const [investmentAmount, setInvestmentAmount] = useState('');

  const handlePackClick = (pack: typeof packs[0]) => {
    setSelectedPackData(pack);
    setIsDialogOpen(true);
    setInvestmentAmount(pack.minInvestment.toString());
  };

  const handleInvest = () => {
    const amount = parseFloat(investmentAmount);
    if (selectedPackData && amount >= selectedPackData.minInvestment && amount <= selectedPackData.maxInvestment && amount <= balance) {
      onSelectPack(selectedPackData.name);
      setBalance(balance - amount);
      setIsDialogOpen(false);
      alert(`Successfully invested ${amount} USDT in ${selectedPackData.name}!`);
    }
  };

  return (
    <div>
      <div className="mb-8 text-center">
        <h2 className="text-white mb-2">Choose Your Investment Pack</h2>
        <p className="text-blue-200">Select the pack that best fits your investment goals</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {packs.map((pack) => {
          const Icon = pack.icon;
          return (
            <div
              key={pack.id}
              className={`relative bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:border-white/40 transition-all cursor-pointer ${
                selectedPack === pack.name ? 'ring-2 ring-blue-400' : ''
              }`}
              onClick={() => handlePackClick(pack)}
            >
              {pack.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-xs">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${pack.color} flex items-center justify-center mb-4`}>
                <Icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-white mb-2">{pack.name}</h3>
              
              <div className="mb-4">
                <p className="text-blue-200 text-sm">Investment Range</p>
                <p className="text-white">
                  {pack.minInvestment} - {pack.maxInvestment.toLocaleString()} USDT
                </p>
              </div>

              <div className="bg-black/30 rounded-lg p-3 mb-4">
                <p className="text-center text-green-400">{pack.dailyReturn}%</p>
                <p className="text-center text-blue-200 text-xs">Daily Returns</p>
              </div>

              <ul className="space-y-2 mb-6">
                {pack.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-blue-100 text-sm">
                    <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                className={`w-full bg-gradient-to-r ${pack.color}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handlePackClick(pack);
                }}
              >
                {selectedPack === pack.name ? 'Active' : 'Select Pack'}
              </Button>
            </div>
          );
        })}
      </div>

      {/* Investment Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-slate-900 text-white border-white/20">
          <DialogHeader>
            <DialogTitle>Invest in {selectedPackData?.name}</DialogTitle>
            <DialogDescription className="text-blue-200">
              Enter the amount you want to invest (Min: {selectedPackData?.minInvestment} USDT, Max: {selectedPackData?.maxInvestment.toLocaleString()} USDT)
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm text-blue-200 mb-2 block">Investment Amount (USDT)</label>
              <input
                type="number"
                value={investmentAmount}
                onChange={(e) => setInvestmentAmount(e.target.value)}
                min={selectedPackData?.minInvestment}
                max={selectedPackData?.maxInvestment}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white"
                placeholder="Enter amount"
              />
              <p className="text-xs text-blue-300 mt-2">Available balance: {balance.toFixed(2)} USDT</p>
            </div>

            {selectedPackData && investmentAmount && (
              <div className="bg-white/5 rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-blue-200">Daily Return:</span>
                  <span className="text-green-400">
                    {(parseFloat(investmentAmount) * selectedPackData.dailyReturn / 100).toFixed(2)} USDT
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-blue-200">Monthly Return:</span>
                  <span className="text-green-400">
                    {(parseFloat(investmentAmount) * selectedPackData.dailyReturn / 100 * 30).toFixed(2)} USDT
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-blue-200">Total at {selectedPackData.duration} days:</span>
                  <span className="text-green-400">
                    {(parseFloat(investmentAmount) * (1 + (selectedPackData.dailyReturn / 100 * selectedPackData.duration))).toFixed(2)} USDT
                  </span>
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="bg-transparent border-white/20 text-white">
              Cancel
            </Button>
            <Button 
              onClick={handleInvest}
              className={`bg-gradient-to-r ${selectedPackData?.color}`}
              disabled={
                !investmentAmount || 
                parseFloat(investmentAmount) < (selectedPackData?.minInvestment || 0) ||
                parseFloat(investmentAmount) > (selectedPackData?.maxInvestment || 0) ||
                parseFloat(investmentAmount) > balance
              }
            >
              Confirm Investment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
