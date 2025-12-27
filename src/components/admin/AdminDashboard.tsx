import { useState } from 'react';
import { TrendingUp, LogOut } from 'lucide-react';
import { UsersManagement } from './UsersManagement';
import { DepositRequests } from './DepositRequests';
import { WithdrawalRequests } from './WithdrawalRequests';
import { InvestmentManagement } from './InvestmentManagement';
import { AffiliateOverview } from './AffiliateOverview';
import { KYCVerification } from './KYCVerification';
import { MessagesManagement } from './MessagesManagement';
import { LanguageSwitcher } from '../LanguageSwitcher';

type AdminTab = 'users' | 'kyc' | 'deposits' | 'withdrawals' | 'investments' | 'affiliates' | 'messages';

interface AdminDashboardProps {
  onLogout: () => void;
}

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('users');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-white mb-1">Admin Dashboard</h1>
                <p className="text-blue-200 text-sm">InvestPro Management Panel</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <LanguageSwitcher />
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="bg-white/10 backdrop-blur-sm rounded-xl p-2 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2">
            <button
              onClick={() => setActiveTab('users')}
              className={`px-4 py-3 rounded-lg transition-all text-sm ${
                activeTab === 'users'
                  ? 'bg-blue-500 text-white'
                  : 'text-blue-100 hover:bg-white/10'
              }`}
            >
              Users
            </button>
            <button
              onClick={() => setActiveTab('kyc')}
              className={`px-4 py-3 rounded-lg transition-all text-sm ${
                activeTab === 'kyc'
                  ? 'bg-blue-500 text-white'
                  : 'text-blue-100 hover:bg-white/10'
              }`}
            >
              KYC Requests
            </button>
            <button
              onClick={() => setActiveTab('deposits')}
              className={`px-4 py-3 rounded-lg transition-all text-sm ${
                activeTab === 'deposits'
                  ? 'bg-blue-500 text-white'
                  : 'text-blue-100 hover:bg-white/10'
              }`}
            >
              Deposits
            </button>
            <button
              onClick={() => setActiveTab('withdrawals')}
              className={`px-4 py-3 rounded-lg transition-all text-sm ${
                activeTab === 'withdrawals'
                  ? 'bg-blue-500 text-white'
                  : 'text-blue-100 hover:bg-white/10'
              }`}
            >
              Withdrawals
            </button>
            <button
              onClick={() => setActiveTab('investments')}
              className={`px-4 py-3 rounded-lg transition-all text-sm ${
                activeTab === 'investments'
                  ? 'bg-blue-500 text-white'
                  : 'text-blue-100 hover:bg-white/10'
              }`}
            >
              Investments
            </button>
            <button
              onClick={() => setActiveTab('affiliates')}
              className={`px-4 py-3 rounded-lg transition-all text-sm ${
                activeTab === 'affiliates'
                  ? 'bg-blue-500 text-white'
                  : 'text-blue-100 hover:bg-white/10'
              }`}
            >
              Affiliates
            </button>
            <button
              onClick={() => setActiveTab('messages')}
              className={`px-4 py-3 rounded-lg transition-all text-sm ${
                activeTab === 'messages'
                  ? 'bg-blue-500 text-white'
                  : 'text-blue-100 hover:bg-white/10'
              }`}
            >
              Messages
            </button>
          </nav>
        </header>

        {/* Content */}
        <main>
          {activeTab === 'users' && <UsersManagement />}
          {activeTab === 'kyc' && <KYCVerification />}
          {activeTab === 'deposits' && <DepositRequests />}
          {activeTab === 'withdrawals' && <WithdrawalRequests />}
          {activeTab === 'investments' && <InvestmentManagement />}
          {activeTab === 'affiliates' && <AffiliateOverview />}
          {activeTab === 'messages' && <MessagesManagement />}
        </main>
      </div>
    </div>
  );
}
