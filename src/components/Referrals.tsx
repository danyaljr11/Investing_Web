import { useState } from 'react';
import { Copy, Check, Users, DollarSign, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { ReferralPacks } from './ReferralPacks';

interface ReferralsProps {
  referralCode: string;
}

const mockReferrals = [
  { id: 1, username: 'User2K9X4L', investment: 2500, earnings: 87.50, joinDate: '2025-10-15', status: 'active' },
  { id: 2, username: 'User5M3P8N', investment: 5000, earnings: 175.00, joinDate: '2025-10-10', status: 'active' },
  { id: 3, username: 'User7Q1R4T', investment: 1000, earnings: 35.00, joinDate: '2025-10-08', status: 'active' },
  { id: 4, username: 'User9S2V6W', investment: 10000, earnings: 350.00, joinDate: '2025-10-05', status: 'active' },
  { id: 5, username: 'User3B7N9M', investment: 3000, earnings: 105.00, joinDate: '2025-09-28', status: 'active' },
];

export function Referrals({ referralCode }: ReferralsProps) {
  const [copied, setCopied] = useState(false);
  const referralLink = `https://investpro.com/ref/${referralCode}`;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const totalReferrals = mockReferrals.length;
  const totalReferralEarnings = mockReferrals.reduce((sum, ref) => sum + ref.earnings, 0);
  const totalReferralInvestments = mockReferrals.reduce((sum, ref) => sum + ref.investment, 0);

  return (
    <div className="space-y-8">
      {/* Referral Packs Section */}
      <ReferralPacks 
        activeReferrals={totalReferrals} 
        totalEarned={totalReferralEarnings}
      />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-blue-200 text-sm">Total Referrals</p>
              <p className="text-white">{totalReferrals}</p>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-blue-200 text-sm">Total Earnings</p>
              <p className="text-white">{totalReferralEarnings.toFixed(2)} USDT</p>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-blue-200 text-sm">Team Investment</p>
              <p className="text-white">{totalReferralInvestments.toLocaleString()} USDT</p>
            </div>
          </div>
        </div>
      </div>

      {/* Referral Code Section */}
      <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-xl p-8 border border-purple-300/30">
        <div className="text-center mb-6">
          <h3 className="text-white mb-2">Your Referral Code</h3>
          <p className="text-purple-100">Share this code and earn commission on every investment!</p>
        </div>

        <div className="max-w-md mx-auto space-y-4">
          <div>
            <label className="text-sm text-purple-200 mb-2 block">Referral Code</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={referralCode}
                readOnly
                className="flex-1 bg-black/30 border border-purple-300/30 rounded-lg px-4 py-3 text-white text-center tracking-widest"
              />
              <Button
                onClick={() => handleCopy(referralCode)}
                variant="outline"
                className="bg-white/10 border-purple-300/30"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          <div>
            <label className="text-sm text-purple-200 mb-2 block">Referral Link</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={referralLink}
                readOnly
                className="flex-1 bg-black/30 border border-purple-300/30 rounded-lg px-4 py-3 text-white text-sm"
              />
              <Button
                onClick={() => handleCopy(referralLink)}
                variant="outline"
                className="bg-white/10 border-purple-300/30"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          <div className="bg-black/20 rounded-lg p-4 text-center">
            <p className="text-purple-200 text-sm mb-1">Commission Rate</p>
            <p className="text-white">3%</p>
          </div>
          <div className="bg-black/20 rounded-lg p-4 text-center">
            <p className="text-purple-200 text-sm mb-1">Lifetime Earnings</p>
            <p className="text-green-400">{totalReferralEarnings.toFixed(2)} USDT</p>
          </div>
        </div>
      </div>

      {/* Referral List */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h3 className="text-white mb-6">Your Referrals</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/20">
                <th className="text-left text-blue-200 pb-3">User</th>
                <th className="text-left text-blue-200 pb-3">Investment</th>
                <th className="text-left text-blue-200 pb-3">Your Earnings</th>
                <th className="text-left text-blue-200 pb-3">Join Date</th>
                <th className="text-left text-blue-200 pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockReferrals.map((referral) => (
                <tr key={referral.id} className="border-b border-white/10 last:border-0">
                  <td className="py-4 text-white">{referral.username}</td>
                  <td className="py-4 text-white">{referral.investment.toLocaleString()} USDT</td>
                  <td className="py-4 text-green-400">+{referral.earnings.toFixed(2)} USDT</td>
                  <td className="py-4 text-blue-200">{referral.joinDate}</td>
                  <td className="py-4">
                    <span className="inline-block px-3 py-1 rounded-full text-xs bg-green-500/20 text-green-400 capitalize">
                      {referral.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {mockReferrals.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-blue-400/30 mx-auto mb-4" />
            <p className="text-blue-200">No referrals yet</p>
            <p className="text-blue-300 text-sm">Share your referral code to start earning!</p>
          </div>
        )}
      </div>

      {/* How It Works */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h3 className="text-white mb-4">How Referral Program Works</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white/5 rounded-lg p-4">
            <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center mb-3">1</div>
            <p className="text-white text-sm mb-2">Share Your Code</p>
            <p className="text-blue-200 text-xs">Share your unique referral code or link with friends</p>
          </div>
          <div className="bg-white/5 rounded-lg p-4">
            <div className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center mb-3">2</div>
            <p className="text-white text-sm mb-2">They Sign Up</p>
            <p className="text-blue-200 text-xs">Your friends register using your referral code</p>
          </div>
          <div className="bg-white/5 rounded-lg p-4">
            <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center mb-3">3</div>
            <p className="text-white text-sm mb-2">They Invest</p>
            <p className="text-blue-200 text-xs">When they make an investment, you earn commission</p>
          </div>
          <div className="bg-white/5 rounded-lg p-4">
            <div className="w-8 h-8 rounded-full bg-yellow-500 text-white flex items-center justify-center mb-3">4</div>
            <p className="text-white text-sm mb-2">You Earn</p>
            <p className="text-blue-200 text-xs">Receive 3% commission instantly to your balance</p>
          </div>
        </div>
      </div>
    </div>
  );
}
