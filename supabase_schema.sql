create table if not exists public.orders (
  id text primary key,
  order_code text unique not null,
  customer_name text not null,
  customer_phone text not null,
  pickup_address text not null,
  pickup_schedule text not null,
  date_label text not null,
  notes text default '',
  summary_text text not null,
  total_price numeric not null default 0,
  status text not null default 'Menunggu konfirmasi',
  payment_status text not null default 'Belum Lunas',
  status_history jsonb not null default '[]'::jsonb,
  created_at timestamptz default now()
);

alter table public.orders enable row level security;

create policy "Pelanggan baca pesanan" on public.orders for select using (true);
create policy "Pelanggan buat pesanan" on public.orders for insert with check (true);
create policy "Admin update pesanan" on public.orders for update using (true);

alter publication supabase_realtime add table public.orders;
