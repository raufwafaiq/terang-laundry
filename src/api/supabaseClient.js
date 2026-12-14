import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Mengecek apakah email termasuk dalam daftar admin di environment variables
export function isAdminEmail(email) {
  if (!email) return false;
  const rawAdmins = import.meta.env.VITE_ADMIN_EMAILS || '';
  const adminList = rawAdmins
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
  return adminList.includes(email.trim().toLowerCase());
}

// Login dengan Google OAuth
export async function loginWithGoogle() {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/login`,
      queryParams: {
        prompt: 'select_account',
      },
    },
  });
  if (error) throw error;
  return data;
}

// Login manual dengan Email & Sandi (dengan verifikasi admin & kredensial)
export async function loginWithEmail(email, password) {
  if (isAdminEmail(email)) {
    throw new Error('Akun admin tidak diizinkan masuk melalui halaman pelanggan.');
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) {
    if (error.message.toLowerCase().includes('invalid login credentials')) {
      throw new Error('Email atau kata sandi salah. Silakan periksa kembali.');
    }
    if (error.message.toLowerCase().includes('email not confirmed')) {
      throw new Error('Email belum dikonfirmasi. Silakan cek kotak masuk email Anda.');
    }
    throw new Error(error.message);
  }

  if (isAdminEmail(data.user?.email)) {
    await supabase.auth.signOut();
    throw new Error('Akun admin tidak diizinkan masuk melalui halaman pelanggan.');
  }

  return data.user;
}

// Daftar akun baru pelanggan
export async function registerWithEmail(fullName, email, password) {
  if (isAdminEmail(email)) {
    throw new Error('Email ini terdaftar sebagai admin dan tidak dapat digunakan untuk akun pelanggan.');
  }

  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: {
        full_name: fullName.trim(),
      },
    },
  });

  if (error) {
    if (error.message.toLowerCase().includes('already registered')) {
      throw new Error('Email ini sudah terdaftar. Silakan langsung masuk.');
    }
    throw new Error(error.message);
  }

  return data;
}

// Keluar (Logout)
export async function logoutClient() {
  await supabase.auth.signOut();
}

// Lacak pesanan asli dari database Supabase (tanpa data dummy)
export async function getOrderByCode(code) {
  if (!code || !code.trim()) return null;

  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .ilike('order_code', code.trim())
    .maybeSingle();

  if (error) {
    console.error('Gagal mengambil data pesanan:', error.message);
    return null;
  }

  return data;
}

// Langganan update status pesanan secara real-time
export function subscribeToRealtimeOrders(callback) {
  const channel = supabase
    .channel('realtime-orders-client')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'orders' },
      (payload) => {
        if (callback) callback(payload);
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}