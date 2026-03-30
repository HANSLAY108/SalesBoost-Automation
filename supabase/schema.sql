-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. users table (extends auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  business_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for profiles
alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles for select
  using ( auth.uid() = id );

create policy "Users can update their own profile"
  on public.profiles for update
  using ( auth.uid() = id );

-- Trigger to create profile on signup
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, business_name)
  values (new.id, new.email, new.raw_user_meta_data->>'business_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. leads table
create table public.leads (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null,
  name text not null,
  email text,
  phone text,
  status text check (status in ('new', 'contacted', 'converted', 'lost')) default 'new',
  source_platform text check (source_platform in ('whatsapp', 'instagram', 'facebook', 'direct')) default 'direct',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for leads
alter table public.leads enable row level security;

create policy "Users can view their own leads"
  on public.leads for select
  using ( auth.uid() = user_id );

create policy "Users can insert their own leads"
  on public.leads for insert
  with check ( auth.uid() = user_id );

create policy "Users can update their own leads"
  on public.leads for update
  using ( auth.uid() = user_id );

create policy "Users can delete their own leads"
  on public.leads for delete
  using ( auth.uid() = user_id );

-- 2.5 connected_accounts table
create table public.connected_accounts (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null,
  platform text check (platform in ('whatsapp', 'instagram', 'facebook')) not null,
  status text check (status in ('connected', 'disconnected')) default 'connected',
  last_sync timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.connected_accounts enable row level security;

create policy "Users can manage their own accounts"
  on public.connected_accounts for all
  using ( auth.uid() = user_id );

-- 3. interactions table
create table public.interactions (
  id uuid default uuid_generate_v4() primary key,
  lead_id uuid references public.leads on delete cascade not null,
  user_id uuid references auth.users not null,
  type text check (type in ('call', 'email', 'meeting', 'message')) not null,
  note text,
  date timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for interactions
alter table public.interactions enable row level security;

create policy "Users can view their own interactions"
  on public.interactions for select
  using ( auth.uid() = user_id );

create policy "Users can insert their own interactions"
  on public.interactions for insert
  with check ( auth.uid() = user_id );

-- 4. followups table
create table public.followups (
  id uuid default uuid_generate_v4() primary key,
  lead_id uuid references public.leads on delete cascade not null,
  user_id uuid references auth.users not null,
  message text not null,
  scheduled_at timestamp with time zone not null,
  status text check (status in ('pending', 'completed')) default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for followups
alter table public.followups enable row level security;

create policy "Users can view their own followups"
  on public.followups for select
  using ( auth.uid() = user_id );

create policy "Users can insert their own followups"
  on public.followups for insert
  with check ( auth.uid() = user_id );

create policy "Users can update their own followups"
  on public.followups for update
  using ( auth.uid() = user_id );

-- 5. ai_workflows table
create table public.ai_workflows (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null,
  lead_id uuid references public.leads on delete cascade not null,
  steps jsonb not null, -- Array of { task, status, due_date }
  status text check (status in ('active', 'completed', 'paused')) default 'active',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.ai_workflows enable row level security;

create policy "Users can manage their own workflows"
  on public.ai_workflows for all
  using ( auth.uid() = user_id );
-- 6. automations table (Global templates/funnels)
create table public.automations (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null,
  name text not null,
  steps jsonb not null, -- Array of { type, title, desc, actionType?, duration_days? }
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.automations enable row level security;

create policy "Users can manage their own global automations"
  on public.automations for all
  using ( auth.uid() = user_id );

-- 7. growth_goals table
create table public.growth_goals (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null,
  type text check (type in ('revenue', 'leads', 'conversion_rate')) not null,
  target_value numeric not null,
  current_value numeric default 0,
  month text not null, -- format YYYY-MM
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.growth_goals enable row level security;

create policy "Users can manage their own growth goals"
  on public.growth_goals for all
  using ( auth.uid() = user_id );

-- 8. metrics_snapshots table (For trend analysis)
create table public.metrics_snapshots (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null,
  snapshot_date date default current_date not null,
  total_leads integer default 0,
  total_revenue numeric default 0,
  conversion_rate numeric default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.metrics_snapshots enable row level security;

create policy "Users can manage their own metrics"
  on public.metrics_snapshots for all
  using ( auth.uid() = user_id );
