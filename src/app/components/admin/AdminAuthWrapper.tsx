import { useState, useEffect, useRef, type FormEvent, type ReactNode } from 'react';
import type { AuthChangeEvent, Session, User } from '@supabase/supabase-js';
import { Lock, AlertCircle, X } from 'lucide-react';
import { isAdminUser, supabase } from '../../utils/supabaseClient';

interface AdminAuthWrapperProps {
  children: ReactNode;
  onNavigate: (page: string) => void;
}

type AuthStatus = 'checking' | 'authenticated' | 'unauthenticated';

export function AdminAuthWrapper({ children, onNavigate }: AdminAuthWrapperProps) {
  const [authStatus, setAuthStatus] = useState<AuthStatus>('checking');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const isVerifyingRef = useRef(true);

  useEffect(() => {
    let active = true;

    const applyVerifiedUser = (user: User | null, sessionError?: string) => {
      if (!active) return;

      if (isAdminUser(user)) {
        setError('');
        setAuthStatus('authenticated');
        return;
      }

      setAuthStatus('unauthenticated');
      if (sessionError) setError(sessionError);
    };

    const restoreSession = async () => {
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();

      if (!active) return;

      if (sessionError || !sessionData.session) {
        isVerifyingRef.current = false;
        applyVerifiedUser(
          null,
          sessionError ? 'Unable to restore the admin session. Please sign in again.' : undefined,
        );
        return;
      }

      const { data: userData, error: userError } = await supabase.auth.getUser(
        sessionData.session.access_token,
      );

      if (!active) return;

      isVerifyingRef.current = false;

      if (userError || !userData.user) {
        await supabase.auth.signOut();
        applyVerifiedUser(null, 'Your admin session has expired. Please sign in again.');
        return;
      }

      if (!isAdminUser(userData.user)) {
        await supabase.auth.signOut();
        applyVerifiedUser(
          null,
          'This account does not have administrator access. The required app_metadata.role is "admin".',
        );
        return;
      }

      applyVerifiedUser(userData.user);
    };

    void restoreSession();

    const applyAuthEvent = (event: AuthChangeEvent, session: Session | null) => {
      if (!active) return;

      if (event === 'SIGNED_OUT') {
        isVerifyingRef.current = false;
        setAuthStatus('unauthenticated');
        return;
      }

      if (
        event === 'INITIAL_SESSION' ||
        event === 'SIGNED_IN' ||
        event === 'TOKEN_REFRESHED' ||
        event === 'USER_UPDATED'
      ) {
        if (isVerifyingRef.current) {
          setAuthStatus('checking');
          return;
        }

        applyVerifiedUser(session?.user ?? null);
      }
    };

    const { data: listener } = supabase.auth.onAuthStateChange(applyAuthEvent);

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    setAuthStatus('checking');
    isVerifyingRef.current = true;

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        throw signInError;
      }

      if (!data.session) {
        throw new Error('Supabase did not return a valid session. Please try again.');
      }

      const { data: userData, error: userError } = await supabase.auth.getUser(
        data.session.access_token,
      );

      if (userError || !userData.user) {
        await supabase.auth.signOut();
        throw new Error('The authenticated session could not be verified. Please sign in again.');
      }

      if (!isAdminUser(userData.user)) {
        await supabase.auth.signOut();
        setError(
          'This account does not have administrator access. The required app_metadata.role is "admin".',
        );
        setAuthStatus('unauthenticated');
        return;
      }

      setAuthStatus('authenticated');
    } catch (loginError) {
      setAuthStatus('unauthenticated');
      setError(
        loginError instanceof Error
          ? loginError.message
          : 'Unable to sign in. Please try again.',
      );
    } finally {
      isVerifyingRef.current = false;
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    // Navigate back to home when closing without authentication
    onNavigate('home');
  };

  if (authStatus === 'checking') {
    return (
      <div className="fixed inset-0 bg-white z-[9999] flex items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-[#0060b4]" />
        <span className="sr-only">
          {isLoading ? 'Verifying administrator access' : 'Checking admin session'}
        </span>
      </div>
    );
  }

  if (authStatus === 'authenticated') {
    return <>{children}</>;
  }

  // Show authentication modal
  return (
    <div className="fixed inset-0 bg-black/50 z-[9999] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
        {/* Modal Header */}
        <div className="relative border-b border-gray-200 px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                <Lock className="w-6 h-6 text-[#0060b4]" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Admin Login
                </h2>
                <p className="text-sm text-gray-500">
                  Enter your credentials
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <form onSubmit={handleLogin} className="p-6 space-y-5">
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              placeholder="Enter email"
              autoComplete="username"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0060b4] focus:border-transparent disabled:bg-gray-50 disabled:cursor-not-allowed transition-colors"
              required
              autoFocus
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
              placeholder="Enter password"
              autoComplete="current-password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0060b4] focus:border-transparent disabled:bg-gray-50 disabled:cursor-not-allowed transition-colors"
              required
            />
          </div>

          {/* Security Notice */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="flex items-start gap-2">
              <Lock className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-blue-900">
                This area is restricted to authorized administrators only.
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#0060b4] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#004d94] focus:outline-none focus:ring-2 focus:ring-[#0060b4] focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Authenticating...
              </span>
            ) : (
              'Login'
            )}
          </button>

          {/* Cancel Button */}
          <button
            type="button"
            onClick={handleClose}
            disabled={isLoading}
            className="w-full bg-white text-gray-700 py-3 px-4 rounded-lg font-medium border border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}
