import { useState } from 'react';
import { TrendingUp, ArrowLeft, Mail, Lock, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { InputOTP, InputOTPGroup, InputOTPSlot } from './ui/input-otp';

interface ForgotPasswordProps {
  onNavigate: (page: 'landing' | 'login' | 'signup' | 'forgot-password') => void;
}

type Step = 'email' | 'verify' | 'reset' | 'success';

export function ForgotPassword({ onNavigate }: ForgotPasswordProps) {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      setError('Email is required');
      return;
    }
    
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Email is invalid');
      return;
    }

    setIsLoading(true);
    setError('');

    // Simulate API call to send reset code
    setTimeout(() => {
      setIsLoading(false);
      setStep('verify');
      alert(`Password reset code sent to ${email}`);
    }, 1500);
  };

  const handleVerifyCode = () => {
    if (code.length !== 6) {
      setError('Please enter the complete 6-digit code');
      return;
    }

    setIsLoading(true);
    setError('');

    // Simulate API verification
    setTimeout(() => {
      setIsLoading(false);
      setStep('reset');
    }, 1500);
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newPassword) {
      setError('Password is required');
      return;
    }
    
    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(newPassword)) {
      setError('Password must contain uppercase, lowercase, and number');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsLoading(true);
    setError('');

    // Simulate API call to reset password
    setTimeout(() => {
      setIsLoading(false);
      setStep('success');
    }, 1500);
  };

  const handleBackToLogin = () => {
    onNavigate('login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <button
          onClick={() => step === 'email' ? onNavigate('login') : setStep('email')}
          className="flex items-center gap-2 text-blue-200 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {step === 'email' ? 'Back to Login' : 'Back'}
        </button>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <span className="text-white text-xl">InvestPro</span>
          </div>

          {/* Step 1: Enter Email */}
          {step === 'email' && (
            <>
              <div className="w-20 h-20 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-6">
                <Mail className="w-10 h-10 text-blue-400" />
              </div>

              <div className="text-center mb-8">
                <h2 className="text-white mb-2">Forgot Password?</h2>
                <p className="text-blue-200">
                  Enter your email address and we'll send you a code to reset your password
                </p>
              </div>

              <form onSubmit={handleSendCode} className="space-y-6">
                <div>
                  <Label htmlFor="email" className="text-blue-200">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError('');
                    }}
                    className="bg-white/10 border-white/20 text-white mt-2"
                    placeholder="Enter your email"
                  />
                  {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-500 py-6"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </span>
                  ) : (
                    'Send Reset Code'
                  )}
                </Button>
              </form>
            </>
          )}

          {/* Step 2: Verify Code */}
          {step === 'verify' && (
            <>
              <div className="w-20 h-20 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-6">
                <Mail className="w-10 h-10 text-purple-400" />
              </div>

              <div className="text-center mb-8">
                <h2 className="text-white mb-2">Enter Verification Code</h2>
                <p className="text-blue-200 mb-2">
                  We've sent a 6-digit code to
                </p>
                <p className="text-white">{email}</p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-blue-200 text-sm mb-3 block text-center">
                    Enter Code
                  </label>
                  <div className="flex justify-center">
                    <InputOTP
                      maxLength={6}
                      value={code}
                      onChange={(value) => {
                        setCode(value);
                        setError('');
                      }}
                    >
                      <InputOTPGroup>
                        <InputOTPSlot index={0} className="bg-white/10 border-white/20 text-white" />
                        <InputOTPSlot index={1} className="bg-white/10 border-white/20 text-white" />
                        <InputOTPSlot index={2} className="bg-white/10 border-white/20 text-white" />
                        <InputOTPSlot index={3} className="bg-white/10 border-white/20 text-white" />
                        <InputOTPSlot index={4} className="bg-white/10 border-white/20 text-white" />
                        <InputOTPSlot index={5} className="bg-white/10 border-white/20 text-white" />
                      </InputOTPGroup>
                    </InputOTP>
                  </div>
                  {error && <p className="text-red-400 text-sm mt-2 text-center">{error}</p>}
                </div>

                <Button
                  onClick={handleVerifyCode}
                  disabled={code.length !== 6 || isLoading}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-500 py-6"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Verifying...
                    </span>
                  ) : (
                    'Verify Code'
                  )}
                </Button>

                <div className="text-center">
                  <button
                    onClick={handleSendCode}
                    className="text-blue-400 hover:text-blue-300 text-sm transition-colors"
                  >
                    Resend Code
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Step 3: Reset Password */}
          {step === 'reset' && (
            <>
              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                <Lock className="w-10 h-10 text-green-400" />
              </div>

              <div className="text-center mb-8">
                <h2 className="text-white mb-2">Create New Password</h2>
                <p className="text-blue-200">
                  Enter your new password below
                </p>
              </div>

              <form onSubmit={handleResetPassword} className="space-y-6">
                <div>
                  <Label htmlFor="newPassword" className="text-blue-200">New Password</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    value={newPassword}
                    onChange={(e) => {
                      setNewPassword(e.target.value);
                      setError('');
                    }}
                    className="bg-white/10 border-white/20 text-white mt-2"
                    placeholder="Create new password"
                  />
                </div>

                <div>
                  <Label htmlFor="confirmPassword" className="text-blue-200">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setError('');
                    }}
                    className="bg-white/10 border-white/20 text-white mt-2"
                    placeholder="Confirm new password"
                  />
                  {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
                </div>

                <div className="bg-white/5 rounded-lg p-4">
                  <p className="text-blue-200 text-sm mb-2">Password Requirements:</p>
                  <ul className="text-blue-300 text-xs space-y-1">
                    <li>• At least 8 characters long</li>
                    <li>• Contains uppercase and lowercase letters</li>
                    <li>• Contains at least one number</li>
                  </ul>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-500 py-6"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Resetting...
                    </span>
                  ) : (
                    'Reset Password'
                  )}
                </Button>
              </form>
            </>
          )}

          {/* Step 4: Success */}
          {step === 'success' && (
            <>
              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-green-400" />
              </div>

              <div className="text-center mb-8">
                <h2 className="text-white mb-2">Password Reset Successful!</h2>
                <p className="text-blue-200">
                  Your password has been successfully reset. You can now login with your new password.
                </p>
              </div>

              <Button
                onClick={handleBackToLogin}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 py-6"
              >
                Back to Login
              </Button>
            </>
          )}
        </div>

        {/* Help Text */}
        {step !== 'success' && (
          <div className="mt-6 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <p className="text-blue-200 text-sm text-center">
              {step === 'email' && '🔒 We\'ll send you a secure code to reset your password'}
              {step === 'verify' && '💡 Check your spam folder if you don\'t see the email'}
              {step === 'reset' && '🔐 Choose a strong password to keep your account secure'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
