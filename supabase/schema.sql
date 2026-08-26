-- ============================================================================
-- Kreationen – Datenbank-Schema
-- Diese Datei einmal komplett im Supabase SQL-Editor ausführen
-- (Projekt → SQL Editor → New query → einfügen → Run).
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- Tabellen
-- ----------------------------------------------------------------------------

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists photos (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references categories(id) on delete set null,
  title text not null,
  description text,
  image_path text not null,
  image_width int,
  image_height int,
  is_gift boolean not null default false,
  status text not null default 'pending' check (status in ('pending', 'approved')),
  uploaded_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  approved_at timestamptz
);

create table if not exists likes (
  id uuid primary key default gen_random_uuid(),
  photo_id uuid not null references photos(id) on delete cascade,
  visitor_id uuid not null,
  created_at timestamptz not null default now(),
  unique (photo_id, visitor_id)
);

create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  photo_id uuid not null references photos(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now(),
  unique (photo_id, user_id)
);

create table if not exists blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  content text not null,
  cover_image_path text,
  status text not null default 'pending' check (status in ('pending', 'approved')),
  author_name text not null default 'Samantha',
  created_at timestamptz not null default now(),
  published_at timestamptz
);

create table if not exists blog_comments (
  id uuid primary key default gen_random_uuid(),
  blog_post_id uuid not null references blog_posts(id) on delete cascade,
  name text not null,
  comment text not null,
  created_at timestamptz not null default now()
);

create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  read boolean not null default false,
  email_sent boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  is_admin boolean not null default false,
  is_reviewer boolean not null default false,
  created_at timestamptz not null default now()
);

-- Wer beim ersten Login automatisch Admin-Rechte bekommt.
create table if not exists admin_emails (
  email text primary key,
  created_at timestamptz not null default now()
);

-- Wer beim ersten Login automatisch Bewertungen abgeben darf ("engerer Kreis").
create table if not exists allowed_reviewer_emails (
  email text primary key,
  added_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- Los geht's: die beiden Haupt-Adressen sind von Anfang an Admins.
-- Weitere Personen für den "engeren Kreis" (Bewertungen) trägt ihr später
-- bequem im Admin-Bereich der Seite ein.
-- ----------------------------------------------------------------------------

insert into admin_emails (email) values
  ('simon.zehetleitner@gmail.com'),
  ('samantha.zehetleitner@gmail.com')
on conflict (email) do nothing;

insert into allowed_reviewer_emails (email) values
  ('simon.zehetleitner@gmail.com'),
  ('samantha.zehetleitner@gmail.com')
on conflict (email) do nothing;

insert into categories (slug, name, sort_order) values
  ('socken', 'Socken', 1),
  ('jacken', 'Jacken', 2),
  ('hosen', 'Hosen', 3),
  ('pullis', 'Pullis', 4),
  ('sonstiges', 'Sonstiges', 5)
on conflict (slug) do nothing;

-- ----------------------------------------------------------------------------
-- Trigger: legt bei jeder neuen Anmeldung automatisch ein Profil an und
-- übernimmt Admin-/Bewerter-Rechte aus den Zulassungslisten oben.
-- ----------------------------------------------------------------------------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, is_admin, is_reviewer)
  values (
    new.id,
    new.email,
    exists (select 1 from public.admin_emails a where a.email = new.email),
    exists (select 1 from public.allowed_reviewer_emails r where r.email = new.email)
  )
  on conflict (id) do update
    set email = excluded.email;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Falls jemand neu auf die Zulassungsliste für Bewertungen gesetzt wird,
-- nachdem er/sie sich schon einmal angemeldet hat, gleich das Profil mit-aktualisieren.
create or replace function public.sync_reviewer_flag()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  update public.profiles set is_reviewer = true where email = new.email;
  return new;
end;
$$;

drop trigger if exists on_allowed_reviewer_added on allowed_reviewer_emails;
create trigger on_allowed_reviewer_added
  after insert on allowed_reviewer_emails
  for each row execute function public.sync_reviewer_flag();

-- ----------------------------------------------------------------------------
-- Row Level Security
-- Grundprinzip: Alle Schreibzugriffe laufen ausschließlich über die
-- Server-Routen der Website mit dem Service-Role-Key (umgeht RLS, prüft
-- Rechte im Code). RLS sorgt hier zusätzlich dafür, dass jemand, der sich
-- direkt mit dem öffentlichen "anon"-Schlüssel bei Supabase meldet, nur
-- bereits freigegebene Inhalte lesen kann und nirgendwo schreiben darf.
-- ----------------------------------------------------------------------------

alter table categories enable row level security;
alter table photos enable row level security;
alter table likes enable row level security;
alter table reviews enable row level security;
alter table blog_posts enable row level security;
alter table blog_comments enable row level security;
alter table contact_messages enable row level security;
alter table profiles enable row level security;
alter table admin_emails enable row level security;
alter table allowed_reviewer_emails enable row level security;

create policy "categories_public_read" on categories
  for select to anon, authenticated using (true);

create policy "photos_public_read_approved" on photos
  for select to anon, authenticated using (status = 'approved');

create policy "likes_public_read" on likes
  for select to anon, authenticated using (true);

create policy "reviews_public_read_for_approved_photos" on reviews
  for select to anon, authenticated using (
    exists (select 1 from photos p where p.id = reviews.photo_id and p.status = 'approved')
  );

create policy "blog_posts_public_read_approved" on blog_posts
  for select to anon, authenticated using (status = 'approved');

create policy "blog_comments_public_read_for_approved_posts" on blog_comments
  for select to anon, authenticated using (
    exists (select 1 from blog_posts b where b.id = blog_comments.blog_post_id and b.status = 'approved')
  );

create policy "profiles_self_read" on profiles
  for select to authenticated using (auth.uid() = id);

-- contact_messages, admin_emails, allowed_reviewer_emails: bewusst keine
-- Lese-/Schreibrichtlinien für anon/authenticated – nur der Service-Role-Key
-- (also nur der Server der Website) kommt an diese Daten heran.

-- ----------------------------------------------------------------------------
-- Storage: Bucket für die Fotos (im Dashboard unter Storage einmalig anlegen,
-- falls das SQL-Storage-API in eurem Projekt nicht verfügbar ist: Storage →
-- "New bucket" → Name "photos" → Public bucket ✅).
-- Der folgende Befehl versucht es zusätzlich automatisch per SQL.
-- ----------------------------------------------------------------------------

insert into storage.buckets (id, name, public)
values ('photos', 'photos', true)
on conflict (id) do nothing;
