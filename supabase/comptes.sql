-- Comptes Kapian : à exécuter une fois dans Supabase (SQL Editor > New query > coller > Run).
-- Le script peut être relancé sans danger : il ne recrée que ce qui manque.
--
-- Ce que la base garde, et rien d'autre (voir content/kapian/pages/confidentialite.md) :
--   profils         le pseudo, le numéro de membre, le choix des e-mails de nouvelles, la date d'inscription
--   fiches_gardees  les fiches qu'un lecteur garde
-- L'adresse e-mail et le mot de passe (chiffré) restent dans auth.users, géré par Supabase.

-- 1. Profils ------------------------------------------------------------------------------------

create table if not exists public.profils (
  id         uuid primary key references auth.users (id) on delete cascade,
  numero     bigint generated always as identity unique,
  pseudo     text not null check (char_length(trim(pseudo)) between 1 and 30),
  nouvelles  boolean not null default false,
  cree_le    timestamptz not null default now()
);

alter table public.profils enable row level security;

drop policy if exists "profils : lire le sien" on public.profils;
create policy "profils : lire le sien" on public.profils
  for select to authenticated using (id = auth.uid());

drop policy if exists "profils : modifier le sien" on public.profils;
create policy "profils : modifier le sien" on public.profils
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

-- Un lecteur ne change que son pseudo et son choix pour les e-mails, jamais son numéro ni sa date.
revoke all on public.profils from anon, authenticated;
grant select on public.profils to authenticated;
grant update (pseudo, nouvelles) on public.profils to authenticated;

-- 2. Fiches gardées -----------------------------------------------------------------------------

create table if not exists public.fiches_gardees (
  user_id   uuid not null default auth.uid() references auth.users (id) on delete cascade,
  fiche     text not null check (char_length(fiche) between 1 and 120),
  garde_le  timestamptz not null default now(),
  primary key (user_id, fiche)
);

alter table public.fiches_gardees enable row level security;

drop policy if exists "fiches : lire les siennes" on public.fiches_gardees;
create policy "fiches : lire les siennes" on public.fiches_gardees
  for select to authenticated using (user_id = auth.uid());

drop policy if exists "fiches : garder" on public.fiches_gardees;
create policy "fiches : garder" on public.fiches_gardees
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "fiches : retirer" on public.fiches_gardees;
create policy "fiches : retirer" on public.fiches_gardees
  for delete to authenticated using (user_id = auth.uid());

revoke all on public.fiches_gardees from anon, authenticated;
grant select, insert, delete on public.fiches_gardees to authenticated;

-- 3. Un profil pour chaque nouveau compte -------------------------------------------------------
-- Le pseudo et le choix des e-mails arrivent avec l'inscription (options.data côté site).

create or replace function public.nouveau_profil()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profils (id, pseudo, nouvelles)
  values (
    new.id,
    left(coalesce(nullif(trim(new.raw_user_meta_data ->> 'pseudo'), ''), 'Lecteur'), 30),
    coalesce((new.raw_user_meta_data ->> 'nouvelles')::boolean, false)
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists kapian_nouveau_profil on auth.users;
create trigger kapian_nouveau_profil
  after insert on auth.users
  for each row execute function public.nouveau_profil();

-- 4. Supprimer son compte -----------------------------------------------------------------------
-- Efface le compte de la personne connectée, et avec lui son profil et ses fiches gardées.

create or replace function public.supprimer_mon_compte()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'non connecté';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.supprimer_mon_compte() from public, anon;
grant execute on function public.supprimer_mon_compte() to authenticated;

-- 5. Pour l'éditeur (à lancer à la main, jamais depuis le site) ---------------------------------
-- Nombre de membres :
--   select count(*) from public.profils;
-- Adresses de ceux qui veulent un e-mail quand un album sort :
--   select u.email, p.pseudo from public.profils p join auth.users u on u.id = p.id where p.nouvelles;
