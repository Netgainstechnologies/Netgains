const UAT_SUPABASE_ORIGIN = 'https://efrehhkjmormfhcbbozn.supabase.co';

export function assertUatSupabaseUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error('SUPABASE_URL is not a valid URL');
  }

  if (
    value !== UAT_SUPABASE_ORIGIN ||
    url.protocol !== 'https:' ||
    url.hostname !== 'efrehhkjmormfhcbbozn.supabase.co' ||
    url.username !== '' ||
    url.password !== '' ||
    url.port !== '' ||
    url.pathname !== '/' ||
    url.search !== '' ||
    url.hash !== ''
  ) {
    throw new Error('SUPABASE_URL does not match the approved UAT origin');
  }

  return UAT_SUPABASE_ORIGIN;
}
