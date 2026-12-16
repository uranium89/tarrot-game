import { createClient, type Session, type SupabaseClient, type User } from '@supabase/supabase-js';

export interface SupabaseEnvConfig {
  url: string;
  anonKey: string;
}

export interface AuthActionResult<T = unknown> {
  data: T | null;
  error: Error | null;
}

const GUEST_ONLY_ERROR = new Error(
  'Supabase is not configured. Running in guest-only mode with local IndexedDB persistence.',
);

let cachedClient: SupabaseClient | null = null;
let cachedKey = '';

export function readSupabaseEnvConfig(
  env: Record<string, string | undefined> = import.meta.env,
): SupabaseEnvConfig | null {
  const url = env.VITE_SUPABASE_URL?.trim() ?? '';
  const anonKey = env.VITE_SUPABASE_ANON_KEY?.trim() ?? '';

  if (!url || !anonKey) {
    return null;
  }

  return { url, anonKey };
}

export function isSupabaseConfigured(
  env: Record<string, string | undefined> = import.meta.env,
): boolean {
  return readSupabaseEnvConfig(env) !== null;
}

export function getSupabaseClient(
  env: Record<string, string | undefined> = import.meta.env,
): SupabaseClient | null {
  const config = readSupabaseEnvConfig(env);
  if (!config) {
    return null;
  }

  const nextKey = `${config.url}::${config.anonKey}`;
  if (!cachedClient || cachedKey !== nextKey) {
    cachedClient = createClient(config.url, config.anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
    cachedKey = nextKey;
  }

  return cachedClient;
}

export function resetSupabaseClientCache(): void {
  cachedClient = null;
  cachedKey = '';
}

export async function getCurrentSession(): Promise<Session | null> {
  const client = getSupabaseClient();
  if (!client) {
    return null;
  }
  const { data, error } = await client.auth.getSession();
  if (error) {
    throw error;
  }
  return data.session;
}

export async function getCurrentUser(): Promise<User | null> {
  const client = getSupabaseClient();
  if (!client) {
    return null;
  }
  const { data, error } = await client.auth.getUser();
  if (error) {
    return null;
  }
  return data.user;
}

export async function signInWithEmail(
  email: string,
  password: string,
): Promise<AuthActionResult<{ user: User | null; session: Session | null }>> {
  const client = getSupabaseClient();
  if (!client) {
    return { data: null, error: GUEST_ONLY_ERROR };
  }
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  return { data: error ? null : data, error: error ? new Error(error.message) : null };
}

export async function signUpWithEmail(
  email: string,
  password: string,
): Promise<AuthActionResult<{ user: User | null; session: Session | null }>> {
  const client = getSupabaseClient();
  if (!client) {
    return { data: null, error: GUEST_ONLY_ERROR };
  }
  const { data, error } = await client.auth.signUp({ email, password });
  return { data: error ? null : data, error: error ? new Error(error.message) : null };
}

export async function signInWithMagicLink(email: string): Promise<AuthActionResult<null>> {
  const client = getSupabaseClient();
  if (!client) {
    return { data: null, error: GUEST_ONLY_ERROR };
  }
  const redirectTo = typeof window !== 'undefined' ? window.location.origin : undefined;
  const { error } = await client.auth.signInWithOtp({
    email,
    options: redirectTo ? { emailRedirectTo: redirectTo } : undefined,
  });
  return { data: null, error: error ? new Error(error.message) : null };
}

export async function signInWithGoogle(): Promise<AuthActionResult<null>> {
  const client = getSupabaseClient();
  if (!client) {
    return { data: null, error: GUEST_ONLY_ERROR };
  }
  const redirectTo = typeof window !== 'undefined' ? window.location.origin : undefined;
  const { error } = await client.auth.signInWithOAuth({
    provider: 'google',
    options: redirectTo ? { redirectTo } : undefined,
  });
  return { data: null, error: error ? new Error(error.message) : null };
}

export async function signOut(): Promise<AuthActionResult<null>> {
  const client = getSupabaseClient();
  if (!client) {
    return { data: null, error: null };
  }
  const { error } = await client.auth.signOut();
  return { data: null, error: error ? new Error(error.message) : null };
}

export function onAuthStateChange(
  callback: (event: string, session: Session | null) => void,
): () => void {
  const client = getSupabaseClient();
  if (!client) {
    return () => {};
  }
  const {
    data: { subscription },
  } = client.auth.onAuthStateChange((event, session) => {
    callback(event, session);
  });
  return () => {
    subscription.unsubscribe();
  };
}
