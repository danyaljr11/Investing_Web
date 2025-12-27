import { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Copy, Check } from 'lucide-react';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface TransactionsProps {
  balance: number;
  setBalance: (balance: number) => void;
}

const mockTransactions = [
  { id: 1, type: 'deposit', amount: 500, date: '2025-10-26 14:30', status: 'completed', txHash: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb8' },
  { id: 2, type: 'earning', amount: 24.50, date: '2025-10-25 08:00', status: 'completed', txHash: '0x8a7f2c9b1d4e6a3f5c8b9e2d1a4c7f3b6e9d2a5c' },
  { id: 3, type: 'withdrawal', amount: 200, date: '2025-10-23 16:45', status: 'completed', txHash: '0x3f6b9e2d1a4c7f8b5c2a9d6e3f1c8b7a4e9d2c5f' },
  { id: 4, type: 'deposit', amount: 1000, date: '2025-10-20 10:15', status: 'completed', txHash: '0x9d2c5f8b7a4e1c3f6b9e2d5a8c1f4b7e3d6a9c2f' },
  { id: 5, type: 'earning', amount: 18.75, date: '2025-10-19 08:00', status: 'completed', txHash: '0x5c2a9d6e3f1c8b7a4e9d2c5f8b1a4e7c3f6b9e2d' },
];

export function Transactions({ balance, setBalance }: TransactionsProps) {
  const [isDepositOpen, setIsDepositOpen] = useState(false);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [usdtAddress, setUsdtAddress] = useState('');
  const [copied, setCopied] = useState(false);

  const platformUsdtAddress = 'TRC20: TXs8kN9mZ4pQ2rL5vB3cD1eF7gH8iJ9kL0';

  const handleCopy = () => {
    navigator.clipboard.writeText(platformUsdtAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDeposit = () => {
    const amount = parseFloat(depositAmount);
    if (amount > 0) {
      // In a real app, this would create a deposit request
      alert(`Deposit request for ${amount} USDT submitted. Please send USDT to the address shown.`);
      setIsDepositOpen(false);
      setDepositAmount('');
      // Simulate deposit being processed (in real app, this would happen after blockchain confirmation)
      setTimeout(() => {
        setBalance(balance + amount);
        alert('Deposit confirmed!');
      }, 3000);
    }
  };

  const handleWithdraw = () => {
    const amount = parseFloat(withdrawAmount);
    if (amount > 0 && amount <= balance && usdtAddress) {
      setBalance(balance - amount);
      alert(`Withdrawal of ${amount} USDT to ${usdtAddress} is being processed.`);
      setIsWithdrawOpen(false);
      setWithdrawAmount('');
      setUsdtAddress('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Button
          onClick={() => setIsDepositOpen(true)}
          className="bg-gradient-to-r from-green-500 to-emerald-500 text-white py-6"
        >
          <ArrowDownLeft className="w-5 h-5 mr-2" />
          Deposit USDT
        </Button>
        <Button
          onClick={() => setIsWithdrawOpen(true)}
          className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-6"
        >
          <ArrowUpRight className="w-5 h-5 mr-2" />
          Withdraw USDT
        </Button>
      </div>

      {/* Transaction History */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h3 className="text-white mb-6">Transaction History</h3>
        
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="bg-white/5 mb-6">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="deposits">Deposits</TabsTrigger>
            <TabsTrigger value="withdrawals">Withdrawals</TabsTrigger>
            <TabsTrigger value="earnings">Earnings</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-3">
            {mockTransactions.map((tx) => (
              <TransactionItem key={tx.id} transaction={tx} />
            ))}
          </TabsContent>

          <TabsContent value="deposits" className="space-y-3">
            {mockTransactions.filter(tx => tx.type === 'deposit').map((tx) => (
              <TransactionItem key={tx.id} transaction={tx} />
            ))}
          </TabsContent>

          <TabsContent value="withdrawals" className="space-y-3">
            {mockTransactions.filter(tx => tx.type === 'withdrawal').map((tx) => (
              <TransactionItem key={tx.id} transaction={tx} />
            ))}
          </TabsContent>

          <TabsContent value="earnings" className="space-y-3">
            {mockTransactions.filter(tx => tx.type === 'earning').map((tx) => (
              <TransactionItem key={tx.id} transaction={tx} />
            ))}
          </TabsContent>
        </Tabs>
      </div>

      {/* Deposit Dialog */}
      <Dialog open={isDepositOpen} onOpenChange={setIsDepositOpen}>
        <DialogContent className="bg-slate-900 text-white border-white/20">
          <DialogHeader>
            <DialogTitle>Deposit USDT</DialogTitle>
            <DialogDescription className="text-blue-200">
              Send USDT to the address below and enter the amount you're depositing
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm text-blue-200 mb-2 block">Platform USDT Address (TRC20)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={platformUsdtAddress}
                  readOnly
                  className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white text-sm"
                />
                <Button
                  onClick={handleCopy}
                  variant="outline"
                  className="bg-white/10 border-white/20"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>
              <p className="text-xs text-yellow-400 mt-2">⚠️ Only send USDT (TRC20) to this address</p>
            </div>

            <div>
              <label className="text-sm text-blue-200 mb-2 block">Deposit Amount (USDT)</label>
              <input
                type="number"
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                min="10"
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white"
                placeholder="Enter amount"
              />
              <p className="text-xs text-blue-300 mt-2">Minimum deposit: 10 USDT</p>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDepositOpen(false)} className="bg-transparent border-white/20 text-white">
              Cancel
            </Button>
            <Button 
              onClick={handleDeposit}
              className="bg-gradient-to-r from-green-500 to-emerald-500"
              disabled={!depositAmount || parseFloat(depositAmount) < 10}
            >
              Confirm Deposit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Withdraw Dialog */}
      <Dialog open={isWithdrawOpen} onOpenChange={setIsWithdrawOpen}>
        <DialogContent className="bg-slate-900 text-white border-white/20">
          <DialogHeader>
            <DialogTitle>Withdraw USDT</DialogTitle>
            <DialogDescription className="text-blue-200">
              Enter your USDT wallet address and the amount you want to withdraw
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm text-blue-200 mb-2 block">Your USDT Address (TRC20)</label>
              <input
                type="text"
                value={usdtAddress}
                onChange={(e) => setUsdtAddress(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white"
                placeholder="Enter your USDT wallet address"
              />
            </div>

            <div>
              <label className="text-sm text-blue-200 mb-2 block">Withdrawal Amount (USDT)</label>
              <input
                type="number"
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
                min="20"
                max={balance}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white"
                placeholder="Enter amount"
              />
              <p className="text-xs text-blue-300 mt-2">
                Available: {balance.toFixed(2)} USDT | Minimum withdrawal: 20 USDT
              </p>
            </div>

            {withdrawAmount && parseFloat(withdrawAmount) > 0 && (
              <div className="bg-white/5 rounded-lg p-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-blue-200">Amount:</span>
                  <span className="text-white">{parseFloat(withdrawAmount).toFixed(2)} USDT</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-blue-200">Network Fee:</span>
                  <span className="text-white">1.00 USDT</span>
                </div>
                <div className="flex justify-between border-t border-white/20 pt-2">
                  <span className="text-blue-200">You'll receive:</span>
                  <span className="text-green-400">{(parseFloat(withdrawAmount) - 1).toFixed(2)} USDT</span>
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsWithdrawOpen(false)} className="bg-transparent border-white/20 text-white">
              Cancel
            </Button>
            <Button 
              onClick={handleWithdraw}
              className="bg-gradient-to-r from-blue-500 to-cyan-500"
              disabled={
                !withdrawAmount || 
                !usdtAddress ||
                parseFloat(withdrawAmount) < 20 ||
                parseFloat(withdrawAmount) > balance
              }
            >
              Confirm Withdrawal
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function TransactionItem({ transaction }: { transaction: typeof mockTransactions[0] }) {
  const getTypeColor = () => {
    switch (transaction.type) {
      case 'deposit': return 'text-green-400';
      case 'withdrawal': return 'text-red-400';
      case 'earning': return 'text-yellow-400';
      default: return 'text-blue-400';
    }
  };

  const getTypeIcon = () => {
    switch (transaction.type) {
      case 'deposit': return <ArrowDownLeft className="w-4 h-4" />;
      case 'withdrawal': return <ArrowUpRight className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center ${getTypeColor()}`}>
          {getTypeIcon()}
        </div>
        <div>
          <p className="text-white capitalize">{transaction.type}</p>
          <p className="text-blue-200 text-xs">{transaction.date}</p>
          <p className="text-blue-300 text-xs font-mono mt-1">
            {transaction.txHash.substring(0, 20)}...
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className={`${getTypeColor()}`}>
          {transaction.type === 'withdrawal' ? '-' : '+'}{transaction.amount.toFixed(2)} USDT
        </p>
        <span className="inline-block px-2 py-1 rounded text-xs bg-green-500/20 text-green-400 mt-1">
          {transaction.status}
        </span>
      </div>
    </div>
  );
}
