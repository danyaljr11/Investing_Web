import { useState } from 'react';
import { FileText, Check, X, Eye } from 'lucide-react';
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
import { Textarea } from '../ui/textarea';

interface KYCRequest {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  country: string;
  documentType: 'passport' | 'id';
  frontDocument: string;
  backDocument?: string;
  submittedDate: string;
  status: 'pending' | 'approved' | 'rejected';
}

const mockKYCRequests: KYCRequest[] = [
  {
    id: 'kyc-001',
    userId: '2',
    fullName: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    country: 'United Kingdom',
    documentType: 'passport',
    frontDocument: 'passport_front.jpg',
    submittedDate: '2025-10-27 14:30',
    status: 'pending',
  },
  {
    id: 'kyc-002',
    userId: '5',
    fullName: 'David Martinez',
    email: 'david.m@email.com',
    country: 'Spain',
    documentType: 'id',
    frontDocument: 'id_front.jpg',
    backDocument: 'id_back.jpg',
    submittedDate: '2025-10-28 09:15',
    status: 'pending',
  },
  {
    id: 'kyc-003',
    userId: '6',
    fullName: 'Lisa Anderson',
    email: 'lisa.a@email.com',
    country: 'Canada',
    documentType: 'passport',
    frontDocument: 'passport_front.jpg',
    submittedDate: '2025-10-26 16:45',
    status: 'pending',
  },
];

export function KYCVerification() {
  const [requests, setRequests] = useState<KYCRequest[]>(mockKYCRequests);
  const [selectedRequest, setSelectedRequest] = useState<KYCRequest | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');

  const handleViewRequest = (request: KYCRequest) => {
    setSelectedRequest(request);
    setIsViewDialogOpen(true);
  };

  const handleApprove = (requestId: string) => {
    setRequests(requests.map(req => 
      req.id === requestId ? { ...req, status: 'approved' } : req
    ));
    setIsViewDialogOpen(false);
    alert('KYC document approved successfully!');
  };

  const handleReject = (requestId: string) => {
    if (!rejectionReason.trim()) {
      alert('Please provide a reason for rejection');
      return;
    }
    setRequests(requests.map(req => 
      req.id === requestId ? { ...req, status: 'rejected' } : req
    ));
    setIsViewDialogOpen(false);
    alert('KYC document rejected. User will be notified.');
    setRejectionReason('');
  };

  const pendingRequests = requests.filter(r => r.status === 'pending');
  const approvedRequests = requests.filter(r => r.status === 'approved');
  const rejectedRequests = requests.filter(r => r.status === 'rejected');

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <p className="text-blue-200 text-sm mb-1">Pending Verification</p>
          <p className="text-white text-2xl">{pendingRequests.length}</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <p className="text-blue-200 text-sm mb-1">Approved</p>
          <p className="text-white text-2xl">{approvedRequests.length}</p>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
          <p className="text-blue-200 text-sm mb-1">Rejected</p>
          <p className="text-white text-2xl">{rejectedRequests.length}</p>
        </div>
      </div>

      {/* Pending Requests */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
        <h3 className="text-white mb-4">Pending KYC Verification Requests</h3>
        
        {pendingRequests.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-blue-400/30 mx-auto mb-4" />
            <p className="text-blue-200">No pending KYC requests</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pendingRequests.map((request) => (
              <div
                key={request.id}
                className="bg-white/5 rounded-lg p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-white">{request.fullName}</p>
                    <p className="text-blue-300 text-sm">{request.email}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        {request.documentType === 'passport' ? 'Passport' : 'National ID'}
                      </Badge>
                      <span className="text-blue-400 text-xs">{request.country}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right mr-4">
                    <p className="text-blue-200 text-sm">Submitted</p>
                    <p className="text-white text-sm">{request.submittedDate}</p>
                  </div>
                  <Button
                    onClick={() => handleViewRequest(request)}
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
        <DialogContent className="bg-slate-900 text-white border-white/20 max-w-3xl">
          <DialogHeader>
            <DialogTitle>KYC Document Review</DialogTitle>
            <DialogDescription className="text-blue-200">
              Review the submitted documents carefully before approval
            </DialogDescription>
          </DialogHeader>
          
          {selectedRequest && (
            <div className="space-y-6">
              {/* User Info */}
              <div className="bg-white/5 rounded-lg p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-blue-200 text-sm mb-1">Full Name</p>
                    <p className="text-white">{selectedRequest.fullName}</p>
                  </div>
                  <div>
                    <p className="text-blue-200 text-sm mb-1">Email</p>
                    <p className="text-white">{selectedRequest.email}</p>
                  </div>
                  <div>
                    <p className="text-blue-200 text-sm mb-1">Country</p>
                    <p className="text-white">{selectedRequest.country}</p>
                  </div>
                  <div>
                    <p className="text-blue-200 text-sm mb-1">Document Type</p>
                    <p className="text-white capitalize">{selectedRequest.documentType}</p>
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div className="space-y-4">
                <div>
                  <p className="text-blue-200 text-sm mb-2">
                    {selectedRequest.documentType === 'passport' ? 'Passport Photo Page' : 'Front Side'}
                  </p>
                  <div className="bg-white/5 rounded-lg p-8 border-2 border-dashed border-white/20 text-center">
                    <FileText className="w-16 h-16 text-blue-400 mx-auto mb-2" />
                    <p className="text-white text-sm">{selectedRequest.frontDocument}</p>
                    <p className="text-blue-300 text-xs mt-1">Click to view full size</p>
                  </div>
                </div>

                {selectedRequest.backDocument && (
                  <div>
                    <p className="text-blue-200 text-sm mb-2">Back Side</p>
                    <div className="bg-white/5 rounded-lg p-8 border-2 border-dashed border-white/20 text-center">
                      <FileText className="w-16 h-16 text-blue-400 mx-auto mb-2" />
                      <p className="text-white text-sm">{selectedRequest.backDocument}</p>
                      <p className="text-blue-300 text-xs mt-1">Click to view full size</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Rejection Reason (if rejecting) */}
              <div>
                <label className="text-blue-200 text-sm mb-2 block">
                  Rejection Reason (optional if approving)
                </label>
                <Textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Provide a reason if rejecting the documents..."
                  className="bg-white/10 border-white/20 text-white min-h-[100px]"
                />
              </div>

              {/* Verification Checklist */}
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                <p className="text-blue-200 text-sm mb-2">Verification Checklist:</p>
                <ul className="text-blue-300 text-xs space-y-1">
                  <li>✓ Document is valid and not expired</li>
                  <li>✓ All information is clearly visible</li>
                  <li>✓ Photo matches the submitted name</li>
                  <li>✓ No signs of tampering or editing</li>
                  <li>✓ Document quality is acceptable</li>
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
              onClick={() => selectedRequest && handleReject(selectedRequest.id)}
              className="bg-red-500 hover:bg-red-600"
            >
              <X className="w-4 h-4 mr-2" />
              Reject
            </Button>
            <Button
              onClick={() => selectedRequest && handleApprove(selectedRequest.id)}
              className="bg-green-500 hover:bg-green-600"
            >
              <Check className="w-4 h-4 mr-2" />
              Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
