import { useState } from 'react';
import { Send, Plus, Trash2, Edit, Users, Gift, ExternalLink } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';

interface Message {
  id: string;
  userId: string;
  userName: string;
  title: string;
  message: string;
  reward: string;
  actionLabel: string;
  platform: 'facebook' | 'instagram' | 'youtube';
  actionUrl?: string;
  status: 'pending' | 'accepted' | 'declined' | 'submitted' | 'approved' | 'rejected';
  submittedLink?: string;
  createdAt: string;
  expiresAt?: string;
}

// Mock users for selection
const mockUsers = [
  { id: 'user-1', name: 'John Doe', email: 'john@example.com' },
  { id: 'user-2', name: 'Sarah Smith', email: 'sarah@example.com' },
  { id: 'user-3', name: 'Michael Chen', email: 'michael@example.com' },
  { id: 'user-4', name: 'Emma Wilson', email: 'emma@example.com' },
  { id: 'user-5', name: 'James Brown', email: 'james@example.com' },
];

// Mock messages
const initialMessages: Message[] = [
  {
    id: 'msg-1',
    userId: 'user-1',
    userName: 'John Doe',
    title: 'Share & Earn $20!',
    message: 'Share our platform on Facebook and earn an instant $20 bonus to your account!',
    reward: '$20 USDT',
    actionLabel: 'Share on Facebook',
    platform: 'facebook',
    actionUrl: 'https://facebook.com/sharer',
    status: 'accepted',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'msg-2',
    userId: 'user-2',
    userName: 'Sarah Smith',
    title: 'Instagram Story Challenge',
    message: 'Post about us on your Instagram story and get a $15 bonus!',
    reward: '$15 USDT',
    actionLabel: 'Share on Instagram',
    platform: 'instagram',
    status: 'submitted',
    submittedLink: 'https://instagram.com/p/example123',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 'msg-3',
    userId: 'user-3',
    userName: 'Michael Chen',
    title: 'YouTube Review Bonus',
    message: 'Create a review video about our platform on YouTube and receive a $50 bonus!',
    reward: '$50 USDT',
    actionLabel: 'Upload to YouTube',
    platform: 'youtube',
    status: 'pending',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
];

export function MessagesManagement() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingMessage, setEditingMessage] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    userId: '',
    title: '',
    message: '',
    reward: '',
    platform: 'facebook' as 'facebook' | 'instagram' | 'youtube',
    actionLabel: '',
    actionUrl: '',
    expiresAt: '',
  });

  const resetForm = () => {
    setFormData({
      userId: '',
      title: '',
      message: '',
      reward: '',
      platform: 'facebook',
      actionLabel: '',
      actionUrl: '',
      expiresAt: '',
    });
    setShowCreateForm(false);
    setEditingMessage(null);
  };

  const handleCreateMessage = () => {
    if (!formData.userId || !formData.title || !formData.message || !formData.reward || !formData.actionLabel) {
      alert('Please fill in all required fields');
      return;
    }

    const selectedUser = mockUsers.find(u => u.id === formData.userId);
    if (!selectedUser) return;

    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      userId: formData.userId,
      userName: selectedUser.name,
      title: formData.title,
      message: formData.message,
      reward: formData.reward,
      actionLabel: formData.actionLabel,
      platform: formData.platform,
      actionUrl: formData.actionUrl || undefined,
      status: 'pending',
      createdAt: new Date().toISOString(),
      expiresAt: formData.expiresAt || undefined,
    };

    setMessages([newMessage, ...messages]);
    resetForm();
  };

  const handleDeleteMessage = (id: string) => {
    if (confirm('Are you sure you want to delete this message?')) {
      setMessages(messages.filter(m => m.id !== id));
    }
  };

  const getStatusBadge = (status: Message['status']) => {
    const styles: Record<Message['status'], string> = {
      pending: 'bg-yellow-500/20 text-yellow-300 border-yellow-400/50',
      accepted: 'bg-blue-500/20 text-blue-300 border-blue-400/50',
      declined: 'bg-red-500/20 text-red-300 border-red-400/50',
      submitted: 'bg-purple-500/20 text-purple-300 border-purple-400/50',
      approved: 'bg-green-500/20 text-green-300 border-green-400/50',
      rejected: 'bg-red-500/20 text-red-300 border-red-400/50',
    };
    return (
      <Badge className={`${styles[status]} border`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const stats = {
    total: messages.length,
    pending: messages.filter(m => m.status === 'pending').length,
    submitted: messages.filter(m => m.status === 'submitted').length,
    approved: messages.filter(m => m.status === 'approved').length,
    declined: messages.filter(m => m.status === 'declined' || m.status === 'rejected').length,
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
          <p className="text-blue-200 text-sm mb-1">Total</p>
          <p className="text-white text-2xl">{stats.total}</p>
        </div>
        <div className="bg-yellow-500/10 backdrop-blur-sm rounded-xl p-4 border border-yellow-400/30">
          <p className="text-yellow-200 text-sm mb-1">Pending</p>
          <p className="text-white text-2xl">{stats.pending}</p>
        </div>
        <div className="bg-purple-500/10 backdrop-blur-sm rounded-xl p-4 border border-purple-400/30">
          <p className="text-purple-200 text-sm mb-1">Submitted</p>
          <p className="text-white text-2xl">{stats.submitted}</p>
        </div>
        <div className="bg-green-500/10 backdrop-blur-sm rounded-xl p-4 border border-green-400/30">
          <p className="text-green-200 text-sm mb-1">Approved</p>
          <p className="text-white text-2xl">{stats.approved}</p>
        </div>
        <div className="bg-red-500/10 backdrop-blur-sm rounded-xl p-4 border border-red-400/30">
          <p className="text-red-200 text-sm mb-1">Declined</p>
          <p className="text-white text-2xl">{stats.declined}</p>
        </div>
      </div>

      {/* Create Message Button */}
      {!showCreateForm && (
        <Button
          onClick={() => setShowCreateForm(true)}
          className="bg-gradient-to-r from-blue-500 to-purple-500"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create New Offer
        </Button>
      )}

      {/* Create/Edit Form */}
      {showCreateForm && (
        <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-sm rounded-xl p-6 border border-blue-300/30">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-white">Create Custom Offer</h3>
            <Button
              onClick={resetForm}
              variant="outline"
              size="sm"
              className="bg-transparent border-white/20 text-white"
            >
              Cancel
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Select User */}
            <div className="md:col-span-2">
              <label className="text-blue-200 text-sm mb-2 block">Select User *</label>
              <Select value={formData.userId} onValueChange={(value) => setFormData({ ...formData, userId: value })}>
                <SelectTrigger className="bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="Choose a user..." />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-white/20">
                  {mockUsers.map(user => (
                    <SelectItem key={user.id} value={user.id} className="text-white hover:bg-white/10">
                      {user.name} ({user.email})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Title */}
            <div className="md:col-span-2">
              <label className="text-blue-200 text-sm mb-2 block">Offer Title *</label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Share & Earn $20!"
                className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
              />
            </div>

            {/* Message */}
            <div className="md:col-span-2">
              <label className="text-blue-200 text-sm mb-2 block">Message *</label>
              <Textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Describe the offer and what the user needs to do..."
                className="bg-white/10 border-white/20 text-white placeholder:text-blue-300 min-h-[100px]"
              />
            </div>

            {/* Platform Selection */}
            <div>
              <label className="text-blue-200 text-sm mb-2 block">Platform *</label>
              <Select value={formData.platform} onValueChange={(value: 'facebook' | 'instagram' | 'youtube') => setFormData({ ...formData, platform: value })}>
                <SelectTrigger className="bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="Choose platform..." />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-white/20">
                  <SelectItem value="facebook" className="text-white hover:bg-white/10">
                    📘 Facebook
                  </SelectItem>
                  <SelectItem value="instagram" className="text-white hover:bg-white/10">
                    📷 Instagram
                  </SelectItem>
                  <SelectItem value="youtube" className="text-white hover:bg-white/10">
                    🎥 YouTube
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Reward */}
            <div>
              <label className="text-blue-200 text-sm mb-2 block">Reward *</label>
              <Input
                value={formData.reward}
                onChange={(e) => setFormData({ ...formData, reward: e.target.value })}
                placeholder="e.g., $20 USDT"
                className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
              />
            </div>

            {/* Action Label */}
            <div>
              <label className="text-blue-200 text-sm mb-2 block">Action Button Label *</label>
              <Input
                value={formData.actionLabel}
                onChange={(e) => setFormData({ ...formData, actionLabel: e.target.value })}
                placeholder="e.g., Share Now"
                className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
              />
            </div>

            {/* Action URL (Optional) */}
            <div>
              <label className="text-blue-200 text-sm mb-2 block">Action URL (Optional)</label>
              <Input
                value={formData.actionUrl}
                onChange={(e) => setFormData({ ...formData, actionUrl: e.target.value })}
                placeholder="https://example.com"
                className="bg-white/10 border-white/20 text-white placeholder:text-blue-300"
              />
            </div>

            {/* Expiry Date (Optional) */}
            <div>
              <label className="text-blue-200 text-sm mb-2 block">Expiry Date (Optional)</label>
              <Input
                type="date"
                value={formData.expiresAt}
                onChange={(e) => setFormData({ ...formData, expiresAt: e.target.value })}
                className="bg-white/10 border-white/20 text-white"
              />
            </div>
          </div>

          <div className="mt-6">
            <Button
              onClick={handleCreateMessage}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500"
            >
              <Send className="w-4 h-4 mr-2" />
              Send Offer to User
            </Button>
          </div>
        </div>
      )}

      {/* Messages List */}
      <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/20">
                <th className="text-left p-4 text-blue-200 text-sm">User</th>
                <th className="text-left p-4 text-blue-200 text-sm">Offer Details</th>
                <th className="text-left p-4 text-blue-200 text-sm">Platform</th>
                <th className="text-left p-4 text-blue-200 text-sm">Reward</th>
                <th className="text-left p-4 text-blue-200 text-sm">Status</th>
                <th className="text-left p-4 text-blue-200 text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((message) => (
                <tr key={message.id} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                        <Users className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-white text-sm">{message.userName}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="text-white text-sm mb-1">{message.title}</p>
                    <p className="text-blue-300 text-xs line-clamp-2">{message.message}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-blue-400 text-xs">{message.actionLabel}</span>
                      {message.actionUrl && <ExternalLink className="w-3 h-3 text-blue-400" />}
                    </div>
                    {message.submittedLink && (
                      <div className="mt-2 bg-white/5 rounded p-2">
                        <p className="text-blue-200 text-xs mb-1">Submitted Link:</p>
                        <a href={message.submittedLink} target="_blank" rel="noopener noreferrer" className="text-blue-400 text-xs hover:underline break-all">
                          {message.submittedLink}
                        </a>
                      </div>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/5">
                      <span className="text-lg">
                        {message.platform === 'facebook' ? '📘' : message.platform === 'instagram' ? '📷' : '🎥'}
                      </span>
                      <span className="text-white text-xs capitalize">{message.platform}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Gift className="w-4 h-4 text-green-400" />
                      <span className="text-green-400 text-sm">{message.reward}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    {getStatusBadge(message.status)}
                  </td>
                  <td className="p-4">
                    <p className="text-blue-200 text-sm">
                      {new Date(message.createdAt).toLocaleDateString()}
                    </p>
                    <p className="text-blue-300 text-xs">
                      {new Date(message.createdAt).toLocaleTimeString()}
                    </p>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {message.status === 'submitted' && (
                        <>
                          <Button
                            onClick={() => {
                              const updatedMessages = messages.map(m => 
                                m.id === message.id ? { ...m, status: 'approved' as const } : m
                              );
                              setMessages(updatedMessages);
                              alert('Link approved! User will be notified.');
                            }}
                            size="sm"
                            className="bg-green-500/20 border-green-400/50 text-green-300 hover:bg-green-500/30"
                          >
                            ✓ Approve
                          </Button>
                          <Button
                            onClick={() => {
                              const updatedMessages = messages.map(m => 
                                m.id === message.id ? { ...m, status: 'rejected' as const } : m
                              );
                              setMessages(updatedMessages);
                              alert('Link rejected.');
                            }}
                            size="sm"
                            className="bg-red-500/20 border-red-400/50 text-red-300 hover:bg-red-500/30"
                          >
                            ✗ Reject
                          </Button>
                        </>
                      )}
                      <Button
                        onClick={() => handleDeleteMessage(message.id)}
                        variant="outline"
                        size="sm"
                        className="bg-red-500/20 border-red-400/50 text-red-300 hover:bg-red-500/30"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {messages.length === 0 && (
            <div className="text-center py-12">
              <Gift className="w-12 h-12 text-blue-400 mx-auto mb-4 opacity-50" />
              <p className="text-blue-200">No messages sent yet</p>
              <p className="text-blue-300 text-sm">Create your first custom offer to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
