import { useState } from 'react';
import { DollarSign, Check, X, Eye } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../ui/dialog';
import { Input } from '../ui/input';

interface DepositRequest {
  id: string;
  userId: string;
  userName: string;
  email: string;
  amount: number;
  txHash: string;
  walletAddress: string;
  submittedDate: string;
  status: 'pending' | 'approved' | 'rejected';
}

const mockDeposits: DepositRequest[] = [
  {
    id: 'dep-001',
    userId: '1',
    userName: 'John Smith',
    email: 'john.smith@email.com',
    amount: 5000,
    txHash: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb8',
    walletAddress: 'TXs8kN9mZ4pQ2rL5vB3cD1eF7gH8iJ9kL0',
    submittedDate: '2025-10-29 10:30',
    status: 'pending',
  },
  {
    id: 'dep-002',
    userId: '3',
    userName: 'Michael Chen',
    email: 'mchen@email.com',
    amount: 2500,
    txHash: '0x8a7f2c9b1d4e6a3f5c8b9e2d1a4c7f3b6e9d2a5c',
    walletAddress: 'TXs8kN9mZ4pQ2rL5vB3cD1eF7gH8iJ9kL0',
    submittedDate: '2025-10-29 09:15',
    status: 'pending',
  },
  {
    id: 'dep-003',
    userId: '2',
    userName: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    amount: 1000,
    txHash: '0x3f6b9e2d1a4c7f8b5c2a9d6e3f1c8b7a4e9d2c5f',
    walletAddress: 'TXs8kN9mZ4pQ2rL5vB3cD1eF7gH8iJ9kL0',
    submittedDate: '2025-10-29 08:45',
    status: 'pending',
  },
];

export function DepositRequests() {
  const [deposits, setDeposits] = useState<DepositRequest[]>(mockDeposits);
  const [selectedDeposit, setSelectedDeposit] = useState<DepositRequest | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

  const handleViewDeposit = (deposit: DepositRequest) => {
    setSelectedDeposit(deposit);
    setIsViewDialogOpen(true);
  };

  const handleApprove = (depositId: string) => {
    setDeposits(deposits.map(dep => 
      dep.id === depositId ? { ...dep, status: 'approved' } : dep
    ));
    setIsViewDialogOpen(false);
    alert('Deposit approved! User balance has been updated.');
  };

  const handleReject = (depositId: string) => {
    setDeposits(deposits.map(dep => 
      dep.id === depositId ? { ...dep, status: 'rejected' } : dep
    ));
    setIsViewDialogOpen(false);
    alert('Deposit rejected. User will be notified.');
  };

  const pendingDeposits = deposits.filter(d => d.status === 'pending');
  const totalPendingAmount = pendingDeposits.reduce((sum, d) => sum + d.amount, 0);

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <p className="text-blue-200 text-sm mb-1">Pending Requests</p>
          <p className="text-white text-2xl">{pendingDeposits.length}</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <p className="text-blue-200 text-sm mb-1">Pending Amount</p>
          <p className="text-white text-2xl">{totalPendingAmount.toLocaleString()} USDT</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <p className="text-blue-200 text-sm mb-1">Today's Deposits</p>
          <p className="text-white text-2xl">{deposits.length}</p>
        </div>
      </div>

      {/* Pending Deposits */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h3 className="text-white mb-4">Pending Deposit Requests</h3>
        
        {pendingDeposits.length === 0 ? (
          <div className="text-center py-12">
            <DollarSign className="w-16 h-16 text-blue-400/30 mx-auto mb-4" />
            <p className="text-blue-200">No pending deposit requests</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pendingDeposits.map((deposit) => (
              <div
                key={deposit.id}
                className="bg-white/5 rounded-lg p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="text-white">{deposit.userName}</p>
                    <p className="text-blue-300 text-sm">{deposit.email}</p>
                    <p className="text-blue-400 text-xs font-mono mt-1">
                      TX: {deposit.txHash.substring(0, 20)}...
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right mr-4">
                    <p className="text-white">{deposit.amount.toLocaleString()} USDT</p>
                    <p className="text-blue-300 text-sm">{deposit.submittedDate}</p>
                  </div>
                  <Button
                    onClick={() => handleViewDeposit(deposit)}
                    className="bg-blue-500 hover:bg-blue-600"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Review
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Review Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="bg-slate-900 text-white border-white/20 max-w-2xl">
          <DialogHeader>
            <DialogTitle>Review Deposit Request</DialogTitle>
          </DialogHeader>
          
          {selectedDeposit && (
            <div className="space-y-6">
              {/* User Info */}
              <div className="bg-white/5 rounded-lg p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-blue-200 text-sm mb-1">User Name</p>
                    <p className="text-white">{selectedDeposit.userName}</p>
                  </div>
                  <div>
                    <p className="text-blue-200 text-sm mb-1">Email</p>
                    <p className="text-white">{selectedDeposit.email}</p>
                  </div>
                  <div>
                    <p className="text-blue-200 text-sm mb-1">Amount</p>
                    <p className="text-white text-xl">{selectedDeposit.amount.toLocaleString()} USDT</p>
                  </div>
                  <div>
                    <p className="text-blue-200 text-sm mb-1">Submitted</p>
                    <p className="text-white">{selectedDeposit.submittedDate}</p>
                  </div>
                </div>
              </div>

              {/* Transaction Details */}
              <div className="space-y-4">
                <div>
                  <p className="text-blue-200 text-sm mb-2">Transaction Hash</p>
                  <div className="bg-white/10 rounded-lg p-3">
                    <p className="text-white font-mono text-sm break-all">{selectedDeposit.txHash}</p>
                  </div>
                </div>

                <div>
                  <p className="text-blue-200 text-sm mb-2">Platform Wallet Address</p>
                  <div className="bg-white/10 rounded-lg p-3">
                    <p className="text-white font-mono text-sm break-all">{selectedDeposit.walletAddress}</p>
                  </div>
                </div>
              </div>

              {/* Verification Notes */}
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <p className="text-yellow-200 text-sm mb-2">Verification Steps:</p>
                <ul className="text-yellow-100 text-xs space-y-1">
                  <li>✓ Verify the transaction hash on blockchain explorer</li>
                  <li>✓ Confirm the amount matches the transaction</li>
                  <li>✓ Check the transaction is sent to correct wallet</li>
                  <li>✓ Ensure transaction has sufficient confirmations</li>
                </ul>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={() => window.open(`https://tronscan.org/#/transaction/${selectedDeposit.txHash}`, '_blank')}
                  variant="outline"
                  className="flex-1 bg-white/10 border-white/20"
                >
                  View on Blockchain
                </Button>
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
              onClick={() => selectedDeposit && handleReject(selectedDeposit.id)}
              className="bg-red-500 hover:bg-red-600"
            >
              <X className="w-4 h-4 mr-2" />
              Reject
            </Button>
            <Button
              onClick={() => selectedDeposit && handleApprove(selectedDeposit.id)}
              className="bg-green-500 hover:bg-green-600"
            >
              <Check className="w-4 h-4 mr-2" />
              Approve & Credit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
