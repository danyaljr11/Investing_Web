import { TrendingUp, Users, Wallet, Package } from 'lucide-react';
import { ProfessionalChart } from './ProfessionalChart';

interface DashboardProps {
  balance: number;
  selectedPack: string | null;
  referralCode: string;
}

export function Dashboard({ balance, selectedPack, referralCode }: DashboardProps) {
  // Calculate growth rate based on selected pack
  const growthRate = selectedPack === 'Starter Pack' ? 2.5
    : selectedPack === 'Professional Pack' ? 5.0
    : selectedPack === 'Premium Pack' ? 10.0
    : selectedPack === 'Elite Pack' ? 12.5
    : 5.0;

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-4">
            <Wallet className="w-8 h-8 text-blue-400" />
          </div>
          <p className="text-blue-200 text-sm mb-1">Available Balance</p>
          <p className="text-white">{balance.toFixed(2)} USDT</p>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-4">
            <Package className="w-8 h-8 text-green-400" />
          </div>
          <p className="text-blue-200 text-sm mb-1">Active Investment</p>
          <p className="text-white">{selectedPack || 'None'}</p>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8 text-yellow-400" />
          </div>
          <p className="text-blue-200 text-sm mb-1">Total Earnings</p>
          <p className="text-white">347.80 USDT</p>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-8 h-8 text-purple-400" />
          </div>
          <p className="text-blue-200 text-sm mb-1">Referrals</p>
          <p className="text-white">12 Active</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Referral Card */}
        <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-xl p-6 border border-purple-300/30">
          <h3 className="text-white mb-4">Your Referral Code</h3>
          <div className="bg-black/30 rounded-lg p-4 mb-4">
            <p className="text-center text-white tracking-widest">{referralCode}</p>
          </div>
          <p className="text-purple-100 text-sm">
            Share your code and earn 5% commission on all referred investments!
          </p>
        </div>

        {/* Recent Activity */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <h3 className="text-white mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { action: 'Deposit', amount: '+500.00 USDT', time: '2 hours ago', color: 'text-green-400' },
              { action: 'Earnings', amount: '+24.50 USDT', time: '1 day ago', color: 'text-green-400' },
              { action: 'Withdrawal', amount: '-200.00 USDT', time: '3 days ago', color: 'text-red-400' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-white/10 last:border-0">
                <div>
                  <p className="text-white text-sm">{activity.action}</p>
                  <p className="text-blue-200 text-xs">{activity.time}</p>
                </div>
                <p className={`${activity.color}`}>{activity.amount}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Professional Income Chart */}
      <ProfessionalChart selectedPack={selectedPack} />

      {/* Investment Performance */}
      {selectedPack && (
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <h3 className="text-white mb-4">Investment Performance</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-blue-200 text-sm mb-1">Daily ROI</p>
              <p className="text-white">
                {growthRate}%
              </p>
            </div>
            <div>
              <p className="text-blue-200 text-sm mb-1">Days Active</p>
              <p className="text-white">15 days</p>
            </div>
            <div>
              <p className="text-blue-200 text-sm mb-1">Total Returns</p>
              <p className="text-green-400">
                +{(growthRate * 15).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
