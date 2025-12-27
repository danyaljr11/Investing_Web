import { useState } from 'react';
import { ArrowUpRight, Check, X, Eye } from 'lucide-react';
import { Button } from '../ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../ui/dialog';
import { Input } from '../ui/input';

interface WithdrawalRequest {
  id: string;
  userId: string;
  userName: string;
  email: string;
  amount: number;
  networkFee: number;
  netAmount: number;
  walletAddress: string;
  submittedDate: string;
  status: 'pending' | 'processing' | 'completed' | 'rejected';
}

const mockWithdrawals: WithdrawalRequest[] = [
  {
    id: 'with-001',
    userId: '1',
    userName: 'John Smith',
    email: 'john.smith@email.com',
    amount: 1000,
    networkFee: 1,
    netAmount: 999,
    walletAddress: 'TYx8kN9mZ4pQ2rL5vB3cD1eF7gH8iJ9kL1',
    submittedDate: '2025-10-29 11:20',
    status: 'pending',
  },
  {
    id: 'with-002',
    userId: '3',
    userName: 'Michael Chen',
    email: 'mchen@email.com',
    amount: 500,
    networkFee: 1,
    netAmount: 499,
    walletAddress: 'TZa9kN9mZ4pQ2rL5vB3cD1eF7gH8iJ9kL2',
    submittedDate: '2025-10-29 10:45',
    status: 'pending',
  },
];

export function WithdrawalRequests() {
  const [withdrawals, setWithdrawals] = useState<WithdrawalRequest[]>(mockWithdrawals);
  const [selectedWithdrawal, setSelectedWithdrawal] = useState<WithdrawalRequest | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [txHash, setTxHash] = useState('');

  const handleViewWithdrawal = (withdrawal: WithdrawalRequest) => {
    setSelectedWithdrawal(withdrawal);
    setIsViewDialogOpen(true);
  };

  const handleProcess = (withdrawalId: string) => {
    if (!txHash.trim()) {
      alert('Please enter the transaction hash');
      return;
    }
    
    setWithdrawals(withdrawals.map(w => 
      w.id === withdrawalId ? { ...w, status: 'completed' } : w
    ));
    setIsViewDialogOpen(false);
    setTxHash('');
    alert('Withdrawal processed successfully! User will be notified.');
  };

  const handleReject = (withdrawalId: string) => {
    setWithdrawals(withdrawals.map(w => 
      w.id === withdrawalId ? { ...w, status: 'rejected' } : w
    ));
    setIsViewDialogOpen(false);
    alert('Withdrawal rejected. User will be notified and funds will be returned.');
  };

  const pendingWithdrawals = withdrawals.filter(w => w.status === 'pending');
  const totalPendingAmount = pendingWithdrawals.reduce((sum, w) => sum + w.amount, 0);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <p className="text-blue-200 text-sm mb-1">Pending Requests</p>
          <p className="text-white text-2xl">{pendingWithdrawals.length}</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <p className="text-blue-200 text-sm mb-1">Pending Amount</p>
          <p className="text-white text-2xl">{totalPendingAmount.toLocaleString()} USDT</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <p className="text-blue-200 text-sm mb-1">Today's Withdrawals</p>
          <p className="text-white text-2xl">{withdrawals.length}</p>
        </div>
      </div>

      {/* Pending Withdrawals */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h3 className="text-white mb-4">Pending Withdrawal Requests</h3>
        
        {pendingWithdrawals.length === 0 ? (
          <div className="text-center py-12">
            <ArrowUpRight className="w-16 h-16 text-blue-400/30 mx-auto mb-4" />
            <p className="text-blue-200">No pending withdrawal requests</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pendingWithdrawals.map((withdrawal) => (
              <div
                key={withdrawal.id}
                className="bg-white/5 rounded-lg p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <ArrowUpRight className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-white">{withdrawal.userName}</p>
                    <p className="text-blue-300 text-sm">{withdrawal.email}</p>
                    <p className="text-blue-400 text-xs font-mono mt-1">
                      To: {withdrawal.walletAddress.substring(0, 20)}...
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right mr-4">
                    <p className="text-white">{withdrawal.amount.toLocaleString()} USDT</p>
                    <p className="text-blue-300 text-sm">Net: {withdrawal.netAmount.toLocaleString()} USDT</p>
                    <p className="text-blue-400 text-xs">{withdrawal.submittedDate}</p>
                  </div>
                  <Button
                    onClick={() => handleViewWithdrawal(withdrawal)}
                    className="bg-blue-500 hover:bg-blue-600"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Process
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Process Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="bg-slate-900 text-white border-white/20 max-w-2xl">
          <DialogHeader>
            <DialogTitle>Process Withdrawal Request</DialogTitle>
          </DialogHeader>
          
          {selectedWithdrawal && (
            <div className="space-y-6">
              {/* User Info */}
              <div className="bg-white/5 rounded-lg p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-blue-200 text-sm mb-1">User Name</p>
                    <p className="text-white">{selectedWithdrawal.userName}</p>
                  </div>
                  <div>
                    <p className="text-blue-200 text-sm mb-1">Email</p>
                    <p className="text-white">{selectedWithdrawal.email}</p>
                  </div>
                  <div>
                    <p className="text-blue-200 text-sm mb-1">Requested Amount</p>
                    <p className="text-white text-xl">{selectedWithdrawal.amount.toLocaleString()} USDT</p>
                  </div>
                  <div>
                    <p className="text-blue-200 text-sm mb-1">Submitted</p>
                    <p className="text-white">{selectedWithdrawal.submittedDate}</p>
                  </div>
                </div>
              </div>

              {/* Withdrawal Details */}
              <div className="space-y-4">
                <div>
                  <p className="text-blue-200 text-sm mb-2">Recipient Wallet Address (TRC20)</p>
                  <div className="bg-white/10 rounded-lg p-3">
                    <p className="text-white font-mono text-sm break-all">{selectedWithdrawal.walletAddress}</p>
                  </div>
                </div>

                <div className="bg-white/5 rounded-lg p-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-blue-200 text-sm">Withdrawal Amount:</span>
                      <span className="text-white">{selectedWithdrawal.amount.toLocaleString()} USDT</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-blue-200 text-sm">Network Fee:</span>
                      <span className="text-white">-{selectedWithdrawal.networkFee.toLocaleString()} USDT</span>
                    </div>
                    <div className="flex justify-between border-t border-white/20 pt-2">
                      <span className="text-blue-200">Net Amount to Send:</span>
                      <span className="text-green-400">{selectedWithdrawal.netAmount.toLocaleString()} USDT</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-blue-200 text-sm mb-2 block">Transaction Hash (after processing)</label>
                  <Input
                    value={txHash}
                    onChange={(e) => setTxHash(e.target.value)}
                    placeholder="Enter transaction hash after sending USDT"
                    className="bg-white/10 border-white/20 text-white font-mono"
                  />
                  <p className="text-blue-300 text-xs mt-1">
                    Send {selectedWithdrawal.netAmount} USDT to the address above, then paste the transaction hash here
                  </p>
                </div>
              </div>

              {/* Warning */}
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <p className="text-yellow-200 text-sm mb-2">Important:</p>
                <ul className="text-yellow-100 text-xs space-y-1">
                  <li>✓ Double-check the wallet address before sending</li>
                  <li>✓ Ensure you're using TRC20 network</li>
                  <li>✓ Verify the amount matches the net amount</li>
                  <li>✓ Save the transaction hash for records</li>
                </ul>
              </div>
            </div>
          )}

          <DialogFooter className="gap-2">
            <Button
              onClick={() => setIsViewDialogOpen(false)}
              variant="outline"
              className="bg-transparent border-white/20"
            >
              Cancel
            </Button>
            <Button
              onClick={() => selectedWithdrawal && handleReject(selectedWithdrawal.id)}
              className="bg-red-500 hover:bg-red-600"
            >
              <X className="w-4 h-4 mr-2" />
              Reject
            </Button>
            <Button
              onClick={() => selectedWithdrawal && handleProcess(selectedWithdrawal.id)}
              disabled={!txHash.trim()}
              className="bg-green-500 hover:bg-green-600"
            >
              <Check className="w-4 h-4 mr-2" />
              Confirm Sent
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
