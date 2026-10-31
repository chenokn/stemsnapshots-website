-- Run this once in the Supabase SQL editor (Project → SQL Editor → New query).

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  stripe_customer_id text unique,
  created_at timestamptz not null default now()
);

create table if not exists public.licenses (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.customers(id) on delete cascade,
  key text not null unique,
  status text not null default 'active', -- 'active' | 'revoked'
  activated_devices int not null default 0,
  max_activations int not null default 3,
  created_at timestamptz not null default now()
);

-- One-time deep-link activation tokens (short-lived, single-use).
create table if not exists public.activation_tokens (
  token text primary key,
  license_id uuid not null references public.licenses(id) on delete cascade,
  used boolean not null default false,
  created_at timestamptz not null default now()
);

-- /account sign-in — one-time, short-lived tokens for the custom magic-link
-- flow (see lib/magicLink.ts, lib/session.ts). Replaces NextAuth/Auth.js,
-- which produced callback URLs that Chrome's phishing heuristics flagged on
-- this domain. No RLS needed here — only the server-side service role key
-- ever touches this table.
create table if not exists public.magic_links (
  token text primary key,
  email text not null,
  expires_at timestamptz not null,
  used boolean not null default false,
  created_at timestamptz not null default now()
);
