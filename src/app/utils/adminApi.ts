import { supabase } from './supabaseClient';
import { isAdminUser } from './supabaseClient';
import { publicAnonKey } from '../../../utils/supabase/info';

export async function adminFetch(
  input: RequestInfo | URL,
  init: RequestInit = {},
): Promise<Response> {
  const { data, error } = await supabase.auth.getSession();

  if (error || !data.session) {
    throw new Error('Your admin session has expired. Please sign in again.');
  }

  const headers = new Headers(init.headers);
  // The Edge gateway for this Make function still expects the legacy anon JWT.
  // The function validates the signed-in administrator token independently.
  headers.set('apikey', publicAnonKey);
  headers.set('Authorization', `Bearer ${publicAnonKey}`);
  headers.set('X-Admin-Authorization', `Bearer ${data.session.access_token}`);

  const response = await fetch(input, {
    ...init,
    headers,
  });

  if (response.status === 401 || response.status === 403) {
    const { data: userData, error: userError } = await supabase.auth.getUser(
      data.session.access_token,
    );

    if (userError || !isAdminUser(userData.user)) {
      await supabase.auth.signOut();
    }
  }

  return response;
}
