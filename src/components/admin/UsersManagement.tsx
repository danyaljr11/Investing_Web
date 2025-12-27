import { useState } from 'react';
import { Search, Eye, Lock, Unlock, UserX, DollarSign } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';

interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  balance: number;
  totalInvested: number;
  totalEarnings: number;
  kycStatus: 'pending' | 'verified' | 'rejected' | 'not_submitted';
  accountStatus: 'active' | 'suspended' | 'banned';
  investmentPack: string | null;
  referralCode: string;
  referrals: number;
  joinDate: string;
}

const mockUsers: User[] = [
  {
    id: '1',
    fullName: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1 234 567 8900',
    country: 'United States',
    balance: 5240.50,
    totalInvested: 10000,
    totalEarnings: 1240.50,
    kycStatus: 'verified',
    accountStatus: 'active',
    investmentPack: 'Premium Pack',
    referralCode: 'INV-JS8K2M',
    referrals: 8,
    joinDate: '2025-09-15',
  },
  {
    id: '2',
    fullName: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '+44 20 1234 5678',
    country: 'United Kingdom',
    balance: 2150.00,
    totalInvested: 5000,
    totalEarnings: 650.00,
    kycStatus: 'pending',
    accountStatus: 'active',
    investmentPack: 'Professional Pack',
    referralCode: 'INV-SJ3P9N',
    referrals: 5,
    joinDate: '2025-10-01',
  },
  {
    id: '3',
    fullName: 'Michael Chen',
    email: 'mchen@email.com',
    phone: '+65 9123 4567',
    country: 'Singapore',
    balance: 890.25,
    totalInvested: 1000,
    totalEarnings: 290.25,
    kycStatus: 'verified',
    accountStatus: 'active',
    investmentPack: 'Starter Pack',
    referralCode: 'INV-MC7L4K',
    referrals: 15,
    joinDate: '2025-08-20',
  },
  {
    id: '4',
    fullName: 'Emma Williams',
    email: 'emma.w@email.com',
    phone: '+1 555 123 4567',
    country: 'Canada',
    balance: 0,
    totalInvested: 500,
    totalEarnings: 75.00,
    kycStatus: 'not_submitted',
    accountStatus: 'active',
    investmentPack: null,
    referralCode: 'INV-EW2N5P',
    referrals: 0,
    joinDate: '2025-10-25',
  },
];

export function UsersManagement() {
  const [users] = useState<User[]>(mockUsers);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.referralCode.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || user.accountStatus === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setIsViewDialogOpen(true);
  };

  const handleSuspendUser = (userId: string) => {
    alert(`User ${userId} has been suspended`);
  };

  const handleActivateUser = (userId: string) => {
    alert(`User ${userId} has been activated`);
  };

  const handleAdjustBalance = (userId: string) => {
    const amount = prompt('Enter amount to add (use negative for deduction):');
    if (amount) {
      alert(`Balance adjusted by ${amount} USDT for user ${userId}`);
    }
  };

  const getKycBadge = (status: User['kycStatus']) => {
    const variants = {
      verified: 'default',
      pending: 'secondary',
      rejected: 'destructive',
      not_submitted: 'outline',
    };
    return (
      <Badge variant={variants[status] as any} className="capitalize">
        {status.replace('_', ' ')}
      </Badge>
    );
  };

  const getStatusBadge = (status: User['accountStatus']) => {
    const colors = {
      active: 'bg-green-500/20 text-green-400',
      suspended: 'bg-yellow-500/20 text-yellow-400',
      banned: 'bg-red-500/20 text-red-400',
    };
    return (
      <span className={`px-2 py-1 rounded text-xs ${colors[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <p className="text-blue-200 text-sm mb-1">Total Users</p>
          <p className="text-white text-2xl">{users.length}</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <p className="text-blue-200 text-sm mb-1">Active Users</p>
          <p className="text-white text-2xl">
            {users.filter(u => u.accountStatus === 'active').length}
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <p className="text-blue-200 text-sm mb-1">KYC Pending</p>
          <p className="text-white text-2xl">
            {users.filter(u => u.kycStatus === 'pending').length}
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <p className="text-blue-200 text-sm mb-1">Total Balance</p>
          <p className="text-white text-2xl">
            {users.reduce((sum, u) => sum + u.balance, 0).toFixed(2)}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-300" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, or referral code..."
              className="pl-10 bg-white/10 border-white/20 text-white"
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="bg-white/10 border-white/20 text-white">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-white/20 text-white">
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="suspended">Suspended</SelectItem>
              <SelectItem value="banned">Banned</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="text-left text-blue-200 text-sm px-6 py-4">User</th>
                <th className="text-left text-blue-200 text-sm px-6 py-4">Balance</th>
                <th className="text-left text-blue-200 text-sm px-6 py-4">Investment</th>
                <th className="text-left text-blue-200 text-sm px-6 py-4">KYC Status</th>
                <th className="text-left text-blue-200 text-sm px-6 py-4">Status</th>
                <th className="text-left text-blue-200 text-sm px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-t border-white/10">
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-white">{user.fullName}</p>
                      <p className="text-blue-300 text-sm">{user.email}</p>
                      <p className="text-blue-400 text-xs">{user.referralCode}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-white">{user.balance.toFixed(2)} USDT</p>
                    <p className="text-green-400 text-sm">+{user.totalEarnings.toFixed(2)}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-white">{user.investmentPack || 'None'}</p>
                    <p className="text-blue-300 text-sm">{user.totalInvested.toFixed(2)} USDT</p>
                  </td>
                  <td className="px-6 py-4">{getKycBadge(user.kycStatus)}</td>
                  <td className="px-6 py-4">{getStatusBadge(user.accountStatus)}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleViewUser(user)}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4 text-blue-400" />
                      </button>
                      {user.accountStatus === 'active' ? (
                        <button
                          onClick={() => handleSuspendUser(user.id)}
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                          title="Suspend User"
                        >
                          <Lock className="w-4 h-4 text-yellow-400" />
                        </button>
                      ) : (
                        <button
                          onClick={() => handleActivateUser(user.id)}
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                          title="Activate User"
                        >
                          <Unlock className="w-4 h-4 text-green-400" />
                        </button>
                      )}
                      <button
                        onClick={() => handleAdjustBalance(user.id)}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                        title="Adjust Balance"
                      >
                        <DollarSign className="w-4 h-4 text-purple-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Details Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="bg-slate-900 text-white border-white/20 max-w-2xl">
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-blue-200 text-sm mb-1">Full Name</p>
                  <p className="text-white">{selectedUser.fullName}</p>
                </div>
                <div>
                  <p className="text-blue-200 text-sm mb-1">Email</p>
                  <p className="text-white">{selectedUser.email}</p>
                </div>
                <div>
                  <p className="text-blue-200 text-sm mb-1">Phone</p>
                  <p className="text-white">{selectedUser.phone}</p>
                </div>
                <div>
                  <p className="text-blue-200 text-sm mb-1">Country</p>
                  <p className="text-white">{selectedUser.country}</p>
                </div>
                <div>
                  <p className="text-blue-200 text-sm mb-1">Referral Code</p>
                  <p className="text-white">{selectedUser.referralCode}</p>
                </div>
                <div>
                  <p className="text-blue-200 text-sm mb-1">Total Referrals</p>
                  <p className="text-white">{selectedUser.referrals}</p>
                </div>
                <div>
                  <p className="text-blue-200 text-sm mb-1">Join Date</p>
                  <p className="text-white">{selectedUser.joinDate}</p>
                </div>
                <div>
                  <p className="text-blue-200 text-sm mb-1">Account Status</p>
                  {getStatusBadge(selectedUser.accountStatus)}
                </div>
              </div>

              <div className="border-t border-white/20 pt-4">
                <h3 className="text-white mb-4">Financial Overview</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-lg p-4">
                    <p className="text-blue-200 text-sm mb-1">Current Balance</p>
                    <p className="text-white text-xl">{selectedUser.balance.toFixed(2)} USDT</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <p className="text-blue-200 text-sm mb-1">Total Invested</p>
                    <p className="text-white text-xl">{selectedUser.totalInvested.toFixed(2)} USDT</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <p className="text-blue-200 text-sm mb-1">Total Earnings</p>
                    <p className="text-green-400 text-xl">+{selectedUser.totalEarnings.toFixed(2)} USDT</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <p className="text-blue-200 text-sm mb-1">Investment Pack</p>
                    <p className="text-white">{selectedUser.investmentPack || 'None'}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
