import { createClient } from '@supabase/supabase-js';
import { INITIAL_ORDERS } from '../constants/laundryData';

const supabaseUrl = (import.meta.env?.VITE_SUPABASE_URL || '').trim();
const supabaseAnonKey = (import.meta.env?.VITE_SUPABASE_ANON_KEY || '').trim();
const rawAdminEmails =
  import.meta.env?.VITE_ADMIN_EMAILS ||
  'admin@teranglaundry.com,rauf@teranglaundry.com';

export const ALLOWED_ADMIN_EMAILS = rawAdminEmails
  .split(',')
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

export const isSupabaseConfigured = Boolean(
  supabaseUrl.startsWith('https://') &&
    supabaseAnonKey &&
    !supabaseUrl.includes('PROJECT_ID_ANDA')
);

let supabaseInstance = null;
if (isSupabaseConfigured) {
  try {
    supabaseInstance = createClient(supabaseUrl, supabaseAnonKey);
  } catch (err) {
    console.warn('Supabase belum dikonfigurasi, menggunakan penyimpanan lokal:', err);
    supabaseInstance = null;
  }
}

export const supabase = supabaseInstance;

const STORAGE_KEY = 'terang_laundry_orders_v3';
const CHANNEL_NAME = 'terang_laundry_realtime_v3';
const ADMIN_SESSION_KEY = 'terang_laundry_admin_session_v3';
const CLIENT_SESSION_KEY = 'terang_laundry_client_session_v3';

// ==================== 1. AUTENTIKASI PELANGGAN (CLIENT SIDE) ====================

export function getClientSession() {
  try {
    const raw = localStorage.getItem(CLIENT_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function loginClient(email, password) {
  const cleanEmail = (email || '').trim().toLowerCase();
  const clientUser = {
    email: cleanEmail,
    name: cleanEmail.split('@')[0] || 'Pelanggan',
    role: 'client'
  };
  localStorage.setItem(CLIENT_SESSION_KEY, JSON.stringify(clientUser));
  return clientUser;
}

export function logoutClient() {
  localStorage.removeItem(CLIENT_SESSION_KEY);
}

// ==================== 2. AUTENTIKASI ADMIN (ADMIN SIDE) ====================

export function getAdminSession() {
  try {
    const raw = sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.role === 'admin' && parsed?.email) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export async function loginAdmin(email, password) {
  const cleanEmail = (email || '').trim().toLowerCase();

  if (!ALLOWED_ADMIN_EMAILS.includes(cleanEmail)) {
    throw new Error(
      'Akses ditolak: Email ini bukan akun Administrator Terang Laundry.'
    );
  }

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password
    });
    if (error) throw new Error(error.message);

    const adminUser = {
      email: data.user.email,
      name: data.user.user_metadata?.full_name || "M. Ra'uf Wafaiq",
      role: 'admin'
    };
    sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(adminUser));
    return adminUser;
  }

  if (!password || password.length < 6) {
    throw new Error(
      'Password admin minimal 6 karakter (contoh: admin123).'
    );
  }

  const adminUser = {
    email: cleanEmail,
    name: "M. Ra'uf Wafaiq",
    role: 'admin'
  };
  sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(adminUser));
  return adminUser;
}

export async function logoutAdmin() {
  if (isSupabaseConfigured && supabase) {
    await supabase.auth.signOut();
  }
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
}

// ==================== 3. CRUD & REAL-TIME PESANAN LAUNDRY ====================

function getLocalOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ORDERS));
      return INITIAL_ORDERS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_ORDERS;
  }
}

function saveLocalOrders(orders) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  window.dispatchEvent(new CustomEvent('orders-updated', { detail: orders }));
  if (typeof BroadcastChannel !== 'undefined') {
    const bc = new BroadcastChannel(CHANNEL_NAME);
    bc.postMessage({ type: 'ORDERS_UPDATED', orders });
    bc.close();
  }
}

export async function fetchAllOrders() {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) return data;
  }
  return getLocalOrders();
}

export async function getOrderByCode(code) {
  const cleanCode = (code || '').trim().toUpperCase();
  if (!cleanCode) return null;

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .ilike('order_code', cleanCode)
      .maybeSingle();
    if (!error && data) return data;
  }

  const orders = getLocalOrders();
  return orders.find((o) => o.order_code.toUpperCase() === cleanCode) || null;
}

export async function createNewOrder(payload) {
  const randomSuffix = Math.random().toString(36).substring(2, 7).toUpperCase();
  const orderCode = payload.order_code || `LDR-${randomSuffix}`;
  const nowTime = new Date().toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit'
  });

  const newOrder = {
    id: `ord-${Date.now()}`,
    order_code: orderCode,
    customer_name: payload.customer_name || 'Pelanggan Terang Laundry',
    customer_phone: payload.customer_phone || '08123456789',
    pickup_address: payload.pickup_address || 'Jakarta',
    pickup_schedule: payload.pickup_schedule || 'jadwal Hari ini, 14.00',
    date_label: new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }),
    notes: payload.notes || '',
    summary_text: payload.summary_text || 'Paket Laundry',
    total_price: payload.total_price || 0,
    status: 'Menunggu konfirmasi',
    payment_status: 'Belum Lunas',
    status_history: [{ status: 'Menunggu konfirmasi', time: nowTime }]
  };

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('orders')
      .insert([newOrder])
      .select()
      .single();
    if (!error && data) return data;
  }

  const nextOrders = [newOrder, ...getLocalOrders()];
  saveLocalOrders(nextOrders);
  return newOrder;
}

export async function updateOrderStatus(orderCode, newStatus, newPaymentStatus) {
  const nowTime = new Date().toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit'
  });

  if (isSupabaseConfigured && supabase) {
    const existing = await getOrderByCode(orderCode);
    const history = Array.isArray(existing?.status_history)
      ? [...existing.status_history]
      : [];
    if (newStatus && !history.some((h) => h.status === newStatus)) {
      history.push({ status: newStatus, time: nowTime });
    }

    const updatePayload = {};
    if (newStatus) {
      updatePayload.status = newStatus;
      updatePayload.status_history = history;
    }
    if (newPaymentStatus) {
      updatePayload.payment_status = newPaymentStatus;
    }

    const { data, error } = await supabase
      .from('orders')
      .update(updatePayload)
      .eq('order_code', orderCode)
      .select()
      .single();

    if (!error && data) return data;
  }

  const nextOrders = getLocalOrders().map((ord) => {
    if (ord.order_code.toUpperCase() !== orderCode.toUpperCase()) return ord;
    const history = Array.isArray(ord.status_history) ? [...ord.status_history] : [];
    if (newStatus && !history.some((h) => h.status === newStatus)) {
      history.push({ status: newStatus, time: nowTime });
    }
    return {
      ...ord,
      status: newStatus || ord.status,
      payment_status: newPaymentStatus || ord.payment_status,
      status_history: history
    };
  });

  saveLocalOrders(nextOrders);
  return nextOrders.find((o) => o.order_code.toUpperCase() === orderCode.toUpperCase());
}

export function subscribeToRealtimeOrders(onOrdersChange) {
  if (isSupabaseConfigured && supabase) {
    const channel = supabase
      .channel('public:orders')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'orders' },
        async () => {
          const latest = await fetchAllOrders();
          onOrdersChange(latest);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }

  const handleCustomEvent = (e) => {
    if (e.detail) onOrdersChange(e.detail);
  };
  window.addEventListener('orders-updated', handleCustomEvent);

  let bc = null;
  if (typeof BroadcastChannel !== 'undefined') {
    bc = new BroadcastChannel(CHANNEL_NAME);
    bc.onmessage = (event) => {
      if (event.data?.type === 'ORDERS_UPDATED') {
        onOrdersChange(event.data.orders);
      }
    };
  }

  return () => {
    window.removeEventListener('orders-updated', handleCustomEvent);
    if (bc) bc.close();
  };
}