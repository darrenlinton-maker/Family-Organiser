-- ═══════════════════════════════════════════════════
-- Family Organizer — Supabase Migration
-- ═══════════════════════════════════════════════════
-- Run this in Supabase → SQL Editor → New Query → Run

-- ─── Members ─────────────────────────────────────
create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  emoji text,
  color text,
  family_id text not null default 'default',
  created_at timestamptz default now()
);

-- ─── Calendar Events ─────────────────────────────
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  date date not null,
  time text,
  member_id uuid references public.members(id) on delete set null,
  color text,
  family_id text not null default 'default',
  created_at timestamptz default now()
);

-- ─── Chores ──────────────────────────────────────
create table if not exists public.chores (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  assigned_to uuid references public.members(id) on delete set null,
  created_by uuid references public.members(id) on delete set null,
  due_date date,
  status text not null default 'To Do'
    check (status in ('To Do', 'In Progress', 'Done')),
  family_id text not null default 'default',
  created_at timestamptz default now()
);

-- ─── Shopping Items ──────────────────────────────
create table if not exists public.shopping_items (
  id uuid primary key default gen_random_uuid(),
  item text not null,
  aisle text,
  added_by uuid references public.members(id) on delete set null,
  checked boolean default false,
  family_id text not null default 'default',
  created_at timestamptz default now()
);

-- ─── Chat Messages ───────────────────────────────
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  from_member uuid references public.members(id) on delete set null,
  text text not null,
  family_id text not null default 'default',
  created_at timestamptz default now()
);

-- ─── Enable Realtime ─────────────────────────────
alter publication supabase_realtime add table public.members;
alter publication supabase_realtime add table public.events;
alter publication supabase_realtime add table public.chores;
alter publication supabase_realtime add table public.shopping_items;
alter publication supabase_realtime add table public.messages;

-- ─── Row Level Security ─────────────────────────
-- Open access for now (tighten later with auth)
alter table public.members enable row level security;
alter table public.events enable row level security;
alter table public.chores enable row level security;
alter table public.shopping_items enable row level security;
alter table public.messages enable row level security;

create policy "Allow all access to members" on public.members for all using (true) with check (true);
create policy "Allow all access to events" on public.events for all using (true) with check (true);
create policy "Allow all access to chores" on public.chores for all using (true) with check (true);
create policy "Allow all access to shopping_items" on public.shopping_items for all using (true) with check (true);
create policy "Allow all access to messages" on public.messages for all using (true) with check (true);

-- ─── Seed Default Family Members ─────────────────
insert into public.members (name, emoji, color, family_id) values
  ('Mum',  '👩', '#FF6B9D', 'default'),
  ('Dad',  '👨', '#845EC2', 'default'),
  ('Lily', '👧', '#00C9A7', 'default'),
  ('Max',  '🧒', '#FFC75F', 'default');
