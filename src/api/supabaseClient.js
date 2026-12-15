import { createClient } from '@supabase/supabase-js';

// Bersihkan akhiran /rest/v1 jika ikut tersalin dari halaman Data API Supabase
const rawSupabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const supabaseUrl = rawSupabaseUrl
  .replace(/\/rest\/v1\/?$/i, '')
  .replace(/\/+$/, '');

const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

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

// ==========================================
// AUTENTIKASI PELANGGAN (GOOGLE & EMAIL)
// ==========================================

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

export async function loginClient(emailOrCredentials, passwordArg) {
  const email =
    typeof emailOrCredentials === 'object' && emailOrCredentials !== null
      ? emailOrCredentials.email
      : emailOrCredentials;
  const password =
    typeof emailOrCredentials === 'object' && emailOrCredentials !== null
      ? emailOrCredentials.password
      : passwordArg;

  const cleanEmail = (email || '').trim();

  if (!cleanEmail || !password) {
    throw new Error('Email dan kata sandi wajib diisi.');
  }

  if (isAdminEmail(cleanEmail)) {
    throw new Error('Akun admin tidak diizinkan masuk melalui halaman pelanggan.');
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: cleanEmail,
    password,
  });

  if (error) {
    const msg = error.message.toLowerCase();
    if (msg.includes('invalid login credentials')) {
      throw new Error('Email atau kata sandi salah. Silakan periksa kembali.');
    }
    if (msg.includes('email not confirmed')) {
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

export const loginWithEmail = loginClient;

export async function registerClient(fullNameOrPayload, emailArg, passwordArg) {
  const fullName =
    typeof fullNameOrPayload === 'object' && fullNameOrPayload !== null
      ? fullNameOrPayload.fullName || fullNameOrPayload.name
      : fullNameOrPayload;
  const email =
    typeof fullNameOrPayload === 'object' && fullNameOrPayload !== null
      ? fullNameOrPayload.email
      : emailArg;
  const password =
    typeof fullNameOrPayload === 'object' && fullNameOrPayload !== null
      ? fullNameOrPayload.password
      : passwordArg;

  const cleanEmail = (email || '').trim();

  if (isAdminEmail(cleanEmail)) {
    throw new Error('Email ini terdaftar sebagai admin dan tidak dapat digunakan untuk akun pelanggan.');
  }

  const { data, error } = await supabase.auth.signUp({
    email: cleanEmail,
    password,
    options: {
      data: {
        full_name: (fullName || '').trim(),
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

export const registerWithEmail = registerClient;

export async function logoutClient() {
  await supabase.auth.signOut();
}

export async function getClientSession() {
  const { data: { session } } = await supabase.auth.getSession();
  if (session?.user && !isAdminEmail(session.user.email)) {
    return session.user;
  }
  return null;
}

// ==========================================
// AUTENTIKASI ADMIN (KHUSUS /admin/login)
// ==========================================

export async function loginAdmin(email, password) {
  if (!isAdminEmail(email)) {
    throw new Error('Email ini tidak memiliki akses sebagai admin.');
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) {
    throw new Error('Email atau kata sandi admin salah.');
  }

  return data.user;
}

export async function logoutAdmin() {
  await supabase.auth.signOut();
}

export async function getAdminSession() {
  const { data: { session } } = await supabase.auth.getSession();
  if (session?.user && isAdminEmail(session.user.email)) {
    return session.user;
  }
  return null;
}

// ==========================================
// OPERASI DATA PESANAN SUPABASE (TANPA DUMMY)
// ==========================================

function generateOrderCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let randomPart = '';
  for (let i = 0; i < 5; i++) {
    randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `LDR-${randomPart}`;
}

export async function fetchAllOrders() {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Gagal memuat daftar pesanan:', error.message);
    return [];
  }

  return data || [];
}

export async function createNewOrder(orderPayload) {
  const generatedId =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `ord-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

  const formattedDate = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const hasExplicitOwner = Object.prototype.hasOwnProperty.call(orderPayload, 'user_id');
  const clientUser = hasExplicitOwner ? null : await getClientSession();

  const payloadWithCode = {
    ...orderPayload,
    id: orderPayload.id || generatedId,
    order_code: orderPayload.order_code || generateOrderCode(),
    date_label: orderPayload.date_label || formattedDate,
    status: orderPayload.status || 'Menunggu konfirmasi',
    payment_status: orderPayload.payment_status || 'Belum Lunas',
    user_id: hasExplicitOwner ? orderPayload.user_id : (clientUser?.id || null),
    user_email: hasExplicitOwner ? (orderPayload.user_email || null) : (clientUser?.email || null),
  };

  const { data, error } = await supabase
    .from('orders')
    .insert([payloadWithCode])
    .select()
    .single();

  if (error) {
    throw new Error(error.message || 'Gagal membuat pesanan baru.');
  }

  return data;
}

export async function updateOrderStatus(orderIdOrCode, newStatus = null, newPaymentStatus = null) {
  const updates = {};
  if (newStatus !== null && newStatus !== undefined) {
    updates.status = newStatus;
  }
  if (newPaymentStatus !== null && newPaymentStatus !== undefined) {
    updates.payment_status = newPaymentStatus;
  }
  if (Object.keys(updates).length === 0) return null;

  const isUuid =
    typeof orderIdOrCode === 'string' &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(orderIdOrCode);

  const { data, error } = await supabase
    .from('orders')
    .update(updates)
    .eq(isUuid ? 'id' : 'order_code', orderIdOrCode)
    .select()
    .single();

  if (error) {
    throw new Error(error.message || 'Gagal memperbarui status pesanan.');
  }

  return data;
}

export async function getOrderByCode(code) {
  if (!code || !code.trim()) return null;

  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .ilike('order_code', code.trim())
    .maybeSingle();

  if (error) {
    console.error('Gagal melacak pesanan:', error.message);
    return null;
  }

  return data;
}

export function subscribeToRealtimeOrders(callback) {
  const uniqueChannelName = `realtime-orders-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  const channel = supabase
    .channel(uniqueChannelName)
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