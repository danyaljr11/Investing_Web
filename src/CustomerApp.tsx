import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { InvestmentPacks } from './components/InvestmentPacks';
import { Transactions } from './components/Transactions';
import { Referrals } from './components/Referrals';
import { OfferPopup, Offer } from './components/OfferPopup';
import { LanguageSwitcher } from './components/LanguageSwitcher';

type DashboardTab = 'dashboard' | 'invest' | 'transactions' | 'referrals';

// Mock offer for current user (in real app, this would come from API)
const mockOffer: Offer = {
  id: 'offer-1',
  userId: 'current-user',
  title: 'Share & Earn $20!',
  message: 'Share our platform on your Facebook profile and earn an instant $20 bonus to your account! Help us grow our community and get rewarded.',
  reward: '$20 USDT',
  actionLabel: 'Share on Facebook',
  actionUrl: 'https://www.facebook.com/sharer/sharer.php?u=https://investpro.com',
  createdAt: new Date().toISOString(),
};

export default function CustomerApp() {
  const [activeTab, setActiveTab] = useState<DashboardTab>('dashboard');
  const [balance, setBalance] = useState(1250.50);
  const [selectedPack, setSelectedPack] = useState<string | null>('Professional Pack');
  const [referralCode] = useState('INV-2K9X4L');
  const [currentOffer, setCurrentOffer] = useState<Offer | null>(null);
  const [dismissedOffers, setDismissedOffers] = useState<string[]>([]);

  // Check for new offers on mount (simulate checking for user-specific offers)
  useEffect(() => {
    // In real app, this would fetch offers from API for current user
    const hasSeenOffer = localStorage.getItem(`offer-seen-${mockOffer.id}`);
    
    if (!hasSeenOffer && !dismissedOffers.includes(mockOffer.id)) {
      // Show offer after a short delay
      setTimeout(() => {
        setCurrentOffer(mockOffer);
      }, 1000);
    }
  }, []);

  const handleAcceptOffer = (offerId: string) => {
    // Mark as accepted
    localStorage.setItem(`offer-seen-${offerId}`, 'accepted');
    setCurrentOffer(null);
    
    // In real app, would call API to track acceptance
    // For demo, show success message
    setTimeout(() => {
      alert('Great! Your $20 reward will be credited once we verify your share. Thank you!');
    }, 500);
  };

  const handleDeclineOffer = (offerId: string) => {
    // Mark as seen/declined
    localStorage.setItem(`offer-seen-${offerId}`, 'declined');
    setDismissedOffers([...dismissedOffers, offerId]);
    setCurrentOffer(null);
  };

  const handleLogout = () => {
    alert('Logout successful! In the full app, you would be redirected to the Landing Page.');
  };

  return (
    <>
      {/* Offer Popup */}
      <OfferPopup 
        offer={currentOffer}
        onAccept={handleAcceptOffer}
        onDecline={handleDeclineOffer}
      />

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-white mb-2">InvestPro Platform</h1>
              <p className="text-blue-200">Your Gateway to Smart Investing</p>
            </div>
            <div className="flex items-center gap-4">
              <LanguageSwitcher />
              <div className="text-right">
                <p className="text-blue-200 text-sm">Total Balance</p>
                <p className="text-white">{balance.toFixed(2)} USDT</p>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="bg-white/10 backdrop-blur-sm rounded-xl p-2 flex gap-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex-1 px-6 py-3 rounded-lg transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-blue-500 text-white'
                  : 'text-blue-100 hover:bg-white/10'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('invest')}
              className={`flex-1 px-6 py-3 rounded-lg transition-all ${
                activeTab === 'invest'
                  ? 'bg-blue-500 text-white'
                  : 'text-blue-100 hover:bg-white/10'
              }`}
            >
              Investment Packs
            </button>
            <button
              onClick={() => setActiveTab('transactions')}
              className={`flex-1 px-6 py-3 rounded-lg transition-all ${
                activeTab === 'transactions'
                  ? 'bg-blue-500 text-white'
                  : 'text-blue-100 hover:bg-white/10'
              }`}
            >
              Transactions
            </button>
            <button
              onClick={() => setActiveTab('referrals')}
              className={`flex-1 px-6 py-3 rounded-lg transition-all ${
                activeTab === 'referrals'
                  ? 'bg-blue-500 text-white'
                  : 'text-blue-100 hover:bg-white/10'
              }`}
            >
              Referrals
            </button>
          </nav>
        </header>

        {/* Content */}
        <main>
          {activeTab === 'dashboard' && (
            <Dashboard 
              balance={balance} 
              selectedPack={selectedPack}
              referralCode={referralCode}
            />
          )}
          {activeTab === 'invest' && (
            <InvestmentPacks 
              onSelectPack={setSelectedPack}
              selectedPack={selectedPack}
              balance={balance}
              setBalance={setBalance}
            />
          )}
          {activeTab === 'transactions' && (
            <Transactions 
              balance={balance}
              setBalance={setBalance}
            />
          )}
          {activeTab === 'referrals' && (
            <Referrals referralCode={referralCode} />
          )}
        </main>
      </div>
    </div>
    </>
  );
}
