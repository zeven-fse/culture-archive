import { createClient } from '@supabase/supabase-js';
import { url, key, type Entry, type Article } from '../data/library';

const client = createClient(url, key, {
  auth: {
    storage: window.sessionStorage,
    detectSessionInUrl: false,
    storageKey: 'zeven-owner',
  },
  global: { fetch: (input, options) => fetch(input, { ...options, cache: 'no-store', referrerPolicy: 'no-referrer' }) },
});
const table = () => client.from('zeven_articles');
const fields = 'slug,section,title,published_at,is_public,revision';

export async function owner() {
  const { data: { session } } = await client.auth.getSession();
  if (!session) return false;
  const { data, error } = await client.rpc('zeven_is_owner');
  if (error || data !== true) {
    await logout();
    return false;
  }
  return true;
}

export async function login(email: string, password: string) {
  const { error } = await client.auth.signInWithPassword({ email, password });
  if (error || !(await owner())) throw new Error('登录失败');
}
export async function logout() {
  try { await client.auth.signOut({ scope: 'local' }); }
  finally {
    for (const name of Object.keys(sessionStorage)) {
      if (name.startsWith('zeven-owner')) sessionStorage.removeItem(name);
    }
  }
}
export function onExit(reset: () => void) {
  client.auth.onAuthStateChange((event) => {
    if (event === 'SIGNED_OUT') reset();
  });
}
export async function list(all: boolean) {
  const rows: Entry[] = [];
  for (;;) {
    let query = table().select(fields).order('published_at', {ascending:false}).order('slug');
    if (!all) query = query.eq('is_public', true);
    const {data, error} = await query.range(rows.length, rows.length + 99);
    if (error) throw error;
    rows.push(...data as Entry[]);
    if (data.length < 100) return rows;
  }
}
export async function read(slug: string, all: boolean) {
  let query = table().select(fields + ',markdown,images').eq('slug', slug);
  if (!all) query = query.eq('is_public', true);
  const {data, error} = await query.maybeSingle();
  if (error) throw error;
  return data as Article | null;
}
export async function setVisibility(page: Entry, visible: boolean) {
  // A stale preview must never publish a different revision.
  const { error } = await table().update({is_public: visible})
    .eq('slug', page.slug).eq('revision', page.revision).eq('is_public', page.is_public)
    .select('revision').single();
  if (error) throw error;
}
