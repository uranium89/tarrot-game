import { useState, type FormEvent } from 'react';
import { LogOut, Mail, Sparkles, UserCheck, X } from 'lucide-react';
import {
  isSupabaseConfigured,
  signInWithEmail,
  signInWithGoogle,
  signInWithMagicLink,
  signOut,
  signUpWithEmail,
} from '@services/supabase/client';

type AuthTab = 'signin' | 'signup' | 'magic';

export interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  userEmail?: string | null;
  onAuthSuccess?: () => void;
  onSignOutSuccess?: () => void;
}

export function AuthModal({
  isOpen,
  onClose,
  userEmail = null,
  onAuthSuccess,
  onSignOutSuccess,
}: AuthModalProps) {
  const [tab, setTab] = useState<AuthTab>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) {
    return null;
  }

  const supabaseEnabled = isSupabaseConfigured();

  const handleEmailSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);
    setIsSubmitting(true);

    try {
      const trimmedEmail = email.trim();
      if (!trimmedEmail) {
        setErrorMessage('Please enter an email address.');
        return;
      }

      if (tab === 'magic') {
        const { error } = await signInWithMagicLink(trimmedEmail);
        if (error) {
          setErrorMessage(error.message);
          return;
        }
        setStatusMessage('Magic link dispatched. Please check your inbox.');
        return;
      }

      if (password.length < 6) {
        setErrorMessage('Password must be at least 6 characters.');
        return;
      }

      const result =
        tab === 'signin'
          ? await signInWithEmail(trimmedEmail, password)
          : await signUpWithEmail(trimmedEmail, password);

      if (result.error) {
        setErrorMessage(result.error.message);
        return;
      }

      if (tab === 'signup' && !result.data?.session) {
        setStatusMessage('Account created. Check your inbox to confirm your email.');
        return;
      }

      setStatusMessage(tab === 'signin' ? 'Signed in. Syncing ledger...' : 'Account ready.');
      onAuthSuccess?.();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleAuth = async () => {
    setErrorMessage(null);
    setStatusMessage(null);
    setIsSubmitting(true);

    try {
      const { error } = await signInWithGoogle();
      if (error) {
        setErrorMessage(error.message);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    setErrorMessage(null);
    setStatusMessage(null);
    setIsSubmitting(true);

    try {
      const { error } = await signOut();
      if (error) {
        setErrorMessage(error.message);
        return;
      }
      setStatusMessage('Signed out. Local guest ledger remains active.');
      onSignOutSuccess?.();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231b15]/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="w-full max-w-md border-2 border-[#231b15] bg-[#faf4e4] p-2 text-[#231b15] shadow-[6px_6px_0_#231b15]">
        <div className="border border-[#231b15]/70 px-6 py-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#231b15] bg-[#efe3c6]">
                <Sparkles className="h-4 w-4 text-[#7c5822]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] tracking-[0.24em] text-[#6d5943] uppercase">
                  Parlor Ledger
                </p>
                <h2 id="auth-modal-title" className="text-xl font-semibold tracking-wide">
                  {userEmail ? 'Patron Account' : 'Cloud Sync & Sign In'}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close authentication modal"
              className="border border-[#231b15]/60 bg-[#efe3c6] p-1.5 text-[#231b15] transition hover:bg-[#e5d4ad]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="my-4 h-px w-full bg-[#231b15]/25" />

          {!supabaseEnabled ? (
            <div className="space-y-4">
              <div className="border border-[#231b15]/50 bg-[#efe3c6] p-4 text-sm text-[#4b3c2d]">
                <p className="font-semibold text-[#231b15]">Guest Mode Active</p>
                <p className="mt-1 leading-relaxed">
                  Cloud credentials are not configured in this environment. Your readings,
                  compendium unlocks, and preferences are saved locally in IndexedDB.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-full border border-[#231b15] bg-[#231b15] px-4 py-2 text-sm font-medium tracking-wider text-[#faf4e4] uppercase transition hover:bg-[#3a2d23]"
              >
                Continue as Guest
              </button>
            </div>
          ) : userEmail ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3 border border-[#231b15]/50 bg-[#efe3c6] p-4">
                <UserCheck className="h-5 w-5 shrink-0 text-[#7c5822]" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs tracking-wider text-[#6d5943] uppercase">Signed in as</p>
                  <p className="truncate text-sm font-semibold text-[#231b15]">{userEmail}</p>
                </div>
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="border border-[#7f1d1d]/60 bg-[#fef2f2] px-3 py-2 text-xs text-[#7f1d1d]"
                >
                  {errorMessage}
                </p>
              )}

              {statusMessage && (
                <p
                  role="status"
                  className="border border-[#231b15]/40 bg-[#efe3c6] px-3 py-2 text-xs text-[#231b15]"
                >
                  {statusMessage}
                </p>
              )}

              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleSignOut}
                className="flex w-full items-center justify-center gap-2 border border-[#231b15] bg-[#efe3c6] px-4 py-2.5 text-sm font-medium tracking-wider text-[#231b15] uppercase transition hover:bg-[#e5d4ad] disabled:opacity-50"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                {isSubmitting ? 'Signing out...' : 'Sign Out'}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-3 border border-[#231b15]">
                {(
                  [
                    ['signin', 'Sign In'],
                    ['signup', 'Register'],
                    ['magic', 'Magic Link'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setTab(key);
                      setErrorMessage(null);
                      setStatusMessage(null);
                    }}
                    className={`px-2 py-2 text-xs font-medium tracking-wider uppercase transition ${
                      tab === key
                        ? 'bg-[#231b15] text-[#faf4e4]'
                        : 'bg-[#efe3c6] text-[#4b3c2d] hover:bg-[#e5d4ad]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleEmailSubmit} className="space-y-3">
                <div>
                  <label
                    htmlFor="auth-email"
                    className="mb-1 block text-xs tracking-wider text-[#6d5943] uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="patron@arcana.atelier"
                    className="w-full border border-[#231b15] bg-[#f4ecd8] px-3 py-2 text-sm text-[#231b15] placeholder:text-[#6d5943]/60 focus:outline-none"
                  />
                </div>

                {tab !== 'magic' && (
                  <div>
                    <label
                      htmlFor="auth-password"
                      className="mb-1 block text-xs tracking-wider text-[#6d5943] uppercase"
                    >
                      Password
                    </label>
                    <input
                      id="auth-password"
                      type="password"
                      autoComplete={tab === 'signin' ? 'current-password' : 'new-password'}
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full border border-[#231b15] bg-[#f4ecd8] px-3 py-2 text-sm text-[#231b15] placeholder:text-[#6d5943]/60 focus:outline-none"
                    />
                  </div>
                )}

                {errorMessage && (
                  <p
                    role="alert"
                    className="border border-[#7f1d1d]/60 bg-[#fef2f2] px-3 py-2 text-xs text-[#7f1d1d]"
                  >
                    {errorMessage}
                  </p>
                )}

                {statusMessage && (
                  <p
                    role="status"
                    className="border border-[#231b15]/40 bg-[#efe3c6] px-3 py-2 text-xs text-[#231b15]"
                  >
                    {statusMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 border border-[#231b15] bg-[#231b15] px-4 py-2.5 text-sm font-medium tracking-wider text-[#faf4e4] uppercase transition hover:bg-[#3a2d23] disabled:opacity-50"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {isSubmitting
                    ? 'Processing...'
                    : tab === 'signin'
                      ? 'Sign In with Email'
                      : tab === 'signup'
                        ? 'Create Account'
                        : 'Send Magic Link'}
                </button>
              </form>

              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-[#231b15]/25" />
                <span className="text-[11px] tracking-widest text-[#6d5943] uppercase">Or</span>
                <div className="h-px flex-1 bg-[#231b15]/25" />
              </div>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleGoogleAuth}
                className="w-full border border-[#231b15] bg-[#efe3c6] px-4 py-2.5 text-sm font-medium tracking-wider text-[#231b15] uppercase transition hover:bg-[#e5d4ad] disabled:opacity-50"
              >
                Continue with Google
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AuthModal;
