import { useState } from 'react';
import { Package, TrendingUp } from 'lucide-react';
import { Button } from '../ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

interface Investment {
  id: string;
  userId: string;
  userName: string;
  email: string;
  pack: string;
  amount: number;
  dailyReturn: number;
  startDate: string;
  daysActive: number;
  totalEarned: number;
  status: 'active' | 'completed' | 'cancelled';
}

const mockInvestments: Investment[] = [
  {
    id: 'inv-001',
    userId: '1',
    userName: 'John Smith',
    email: 'john.smith@email.com',
    pack: 'Premium Pack',
    amount: 10000,
    dailyReturn: 2.5,
    startDate: '2025-10-10',
    daysActive: 19,
    totalEarned: 4750,
    status: 'active',
  },
  {
    id: 'inv-002',
    userId: '2',
    userName: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    pack: 'Professional Pack',
    amount: 5000,
    dailyReturn: 2.0,
    startDate: '2025-10-15',
    daysActive: 14,
    totalEarned: 1400,
    status: 'active',
  },
  {
    id: 'inv-003',
    userId: '3',
    userName: 'Michael Chen',
    email: 'mchen@email.com',
    pack: 'Starter Pack',
    amount: 1000,
    dailyReturn: 1.5,
    startDate: '2025-09-20',
    daysActive: 39,
    totalEarned: 585,
    status: 'active',
  },
];

export function InvestmentManagement() {
  const [investments] = useState<Investment[]>(mockInvestments);
  const [filterPack, setFilterPack] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredInvestments = investments.filter(inv => {
    const matchesPack = filterPack === 'all' || inv.pack === filterPack;
    const matchesStatus = filterStatus === 'all' || inv.status === filterStatus;
    return matchesPack && matchesStatus;
  });

  const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);
  const totalEarnings = investments.reduce((sum, inv) => sum + inv.totalEarned, 0);
  const activeInvestments = investments.filter(inv => inv.status === 'active').length;

  const getStatusColor = (status: Investment['status']) => {
    const colors = {
      active: 'bg-green-500/20 text-green-400',
      completed: 'bg-blue-500/20 text-blue-400',
      cancelled: 'bg-red-500/20 text-red-400',
    };
    return colors[status];
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <p className="text-blue-200 text-sm mb-1">Active Investments</p>
          <p className="text-white text-2xl">{activeInvestments}</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <p className="text-blue-200 text-sm mb-1">Total Invested</p>
          <p className="text-white text-2xl">{totalInvested.toLocaleString()} USDT</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <p className="text-blue-200 text-sm mb-1">Total Earnings Paid</p>
          <p className="text-white text-2xl">{totalEarnings.toLocaleString()} USDT</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <p className="text-blue-200 text-sm mb-1">Avg ROI</p>
          <p className="text-white text-2xl">
            {((totalEarnings / totalInvested) * 100).toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Pack Performance */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h3 className="text-white mb-4">Investment Pack Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {['Starter Pack', 'Professional Pack', 'Premium Pack', 'Elite Pack'].map((pack, index) => {
            const packInvestments = investments.filter(inv => inv.pack === pack);
            const count = packInvestments.length;
            const total = packInvestments.reduce((sum, inv) => sum + inv.amount, 0);
            
            return (
              <div key={pack} className="bg-white/5 rounded-lg p-4">
                <p className="text-blue-200 text-sm mb-2">{pack}</p>
                <p className="text-white mb-1">{count} Active</p>
                <p className="text-green-400 text-sm">{total.toLocaleString()} USDT</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select value={filterPack} onValueChange={setFilterPack}>
            <SelectTrigger className="bg-white/10 border-white/20 text-white">
              <SelectValue placeholder="Filter by pack" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-white/20 text-white">
              <SelectItem value="all">All Packs</SelectItem>
              <SelectItem value="Starter Pack">Starter Pack</SelectItem>
              <SelectItem value="Professional Pack">Professional Pack</SelectItem>
              <SelectItem value="Premium Pack">Premium Pack</SelectItem>
              <SelectItem value="Elite Pack">Elite Pack</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="bg-white/10 border-white/20 text-white">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-white/20 text-white">
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Investments Table */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="text-left text-blue-200 text-sm px-6 py-4">Investor</th>
                <th className="text-left text-blue-200 text-sm px-6 py-4">Pack</th>
                <th className="text-left text-blue-200 text-sm px-6 py-4">Amount</th>
                <th className="text-left text-blue-200 text-sm px-6 py-4">Daily Return</th>
                <th className="text-left text-blue-200 text-sm px-6 py-4">Days Active</th>
                <th className="text-left text-blue-200 text-sm px-6 py-4">Total Earned</th>
                <th className="text-left text-blue-200 text-sm px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvestments.map((inv) => (
                <tr key={inv.id} className="border-t border-white/10">
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-white">{inv.userName}</p>
                      <p className="text-blue-300 text-sm">{inv.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-white">{inv.pack}</p>
                    <p className="text-blue-300 text-xs">{inv.startDate}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-white">{inv.amount.toLocaleString()} USDT</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-white">{inv.dailyReturn}%</p>
                    <p className="text-green-400 text-sm">
                      +{((inv.amount * inv.dailyReturn) / 100).toFixed(2)} USDT
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-white">{inv.daysActive} days</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-green-400">+{inv.totalEarned.toFixed(2)} USDT</p>
                    <p className="text-blue-300 text-sm">
                      ROI: {((inv.totalEarned / inv.amount) * 100).toFixed(1)}%
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(inv.status)}`}>
                      {inv.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
