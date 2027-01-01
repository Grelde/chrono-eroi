-- Esegui questo script una volta nel pannello Supabase: SQL Editor -> New query -> Run
create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;
create policy "leggi i tuoi progressi" on public.progress for select using (auth.uid() = user_id);
create policy "crea i tuoi progressi" on public.progress for insert with check (auth.uid() = user_id);
create policy "aggiorna i tuoi progressi" on public.progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "cancella i tuoi progressi" on public.progress for delete using (auth.uid() = user_id);

-- ===== Amici (v0.67.0): esegui anche questa parte una volta (SQL Editor -> New query -> Run) =====
-- Nome pubblico dell'account (lo vedono gli utenti registrati, per cercarsi)
create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  nick text unique not null check (char_length(nick) between 3 and 20 and nick ~ '^[A-Za-z0-9_.-]+$'),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "profili visibili agli utenti registrati" on public.profiles for select to authenticated using (true);
create policy "crea il tuo profilo" on public.profiles for insert to authenticated with check (auth.uid() = user_id);
create policy "modifica il tuo profilo" on public.profiles for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "cancella il tuo profilo" on public.profiles for delete to authenticated using (auth.uid() = user_id);

-- Chi segue chi: amici = ci si segue a vicenda
create table if not exists public.follows (
  follower uuid not null references auth.users(id) on delete cascade,
  followee uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower, followee),
  check (follower <> followee)
);
alter table public.follows enable row level security;
create policy "vedi chi segui e chi ti segue" on public.follows for select to authenticated using (auth.uid() in (follower, followee));
create policy "segui qualcuno" on public.follows for insert to authenticated with check (auth.uid() = follower);
create policy "smetti di seguire" on public.follows for delete to authenticated using (auth.uid() = follower);

create or replace function public.mutual(a uuid, b uuid) returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from public.follows where follower = a and followee = b)
     and exists (select 1 from public.follows where follower = b and followee = a)
$$;

-- Progressi pubblici (eroi, livelli, titoli, medaglie): li vedono solo gli amici
create table if not exists public.public_stats (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.public_stats enable row level security;
create policy "progressi visibili agli amici" on public.public_stats for select to authenticated using (auth.uid() = user_id or public.mutual(auth.uid(), user_id));
create policy "crea i tuoi progressi pubblici" on public.public_stats for insert to authenticated with check (auth.uid() = user_id);
create policy "aggiorna i tuoi progressi pubblici" on public.public_stats for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Imprese (achievement): le vedono solo gli amici
create table if not exists public.feed (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  hero text not null check (char_length(hero) <= 40),
  txt text not null check (char_length(txt) <= 200),
  created_at timestamptz not null default now()
);
create index if not exists feed_user_time on public.feed (user_id, created_at desc);
alter table public.feed enable row level security;
create policy "imprese visibili agli amici" on public.feed for select to authenticated using (auth.uid() = user_id or public.mutual(auth.uid(), user_id));
create policy "pubblica le tue imprese" on public.feed for insert to authenticated with check (auth.uid() = user_id);
create policy "cancella le tue imprese" on public.feed for delete to authenticated using (auth.uid() = user_id);

-- ===== Reazioni alle imprese (v0.68.0): le mettono gli amici, le vede chi può vedere l'impresa =====
create or replace function public.can_see_feed(f bigint) returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from public.feed where id = f and (user_id = auth.uid() or public.mutual(auth.uid(), user_id)))
$$;
create table if not exists public.reactions (
  feed_id bigint not null references public.feed(id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  emoji text not null check (emoji in ('👏','🎉','🔥','💪','😮')),
  created_at timestamptz not null default now(),
  primary key (feed_id, user_id, emoji)
);
alter table public.reactions enable row level security;
create policy "vedi le reazioni delle imprese visibili" on public.reactions for select to authenticated using (public.can_see_feed(feed_id));
create policy "reagisci alle imprese degli amici" on public.reactions for insert to authenticated
  with check (auth.uid() = user_id and public.can_see_feed(feed_id)
              and not exists (select 1 from public.feed f where f.id = reactions.feed_id and f.user_id = auth.uid()));
create policy "togli le tue reazioni" on public.reactions for delete to authenticated using (auth.uid() = user_id);

-- ===== Permessi (v1.122.0) =====
-- Nei progetti nuovi Supabase non li assegna da solo: senza, l'app riceve «permission denied» (42501).
-- Le policy qui sopra continuano a decidere quali righe vede e modifica ogni utente.
grant select, insert, update, delete on public.progress, public.profiles to authenticated;
grant select, insert, delete on public.follows, public.feed, public.reactions to authenticated;
grant select, insert, update on public.public_stats to authenticated;
grant execute on function public.mutual(uuid, uuid), public.can_see_feed(bigint) to authenticated;
