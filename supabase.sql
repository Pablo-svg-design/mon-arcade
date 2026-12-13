-- Mon Arcade : préparation de la base Supabase (à exécuter UNE fois dans « SQL Editor »)

-- 1) Table des profils : un profil par compte, protégé par la sécurité au niveau des lignes (RLS)
create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  username    text not null check (username ~ '^[A-Za-z0-9_]{3,20}$'),
  birthdate   date,
  city        text,
  postal_code text check (postal_code ~ '^[0-9]{5}$'),
  created_at  timestamptz not null default now()
);
create unique index profiles_username_lower on public.profiles (lower(username));

alter table public.profiles enable row level security;
create policy "Lire son propre profil"    on public.profiles for select using (auth.uid() = id);
create policy "Modifier son propre profil" on public.profiles for update using (auth.uid() = id);

-- 2) Recopie automatique des champs du formulaire dans le profil, à la création du compte
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username, birthdate, city, postal_code)
  values (
    new.id,
    new.raw_user_meta_data ->> 'username',
    nullif(new.raw_user_meta_data ->> 'birthdate', '')::date,
    new.raw_user_meta_data ->> 'city',
    new.raw_user_meta_data ->> 'postal_code'
  );
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 3) Vérification de disponibilité du nom d'utilisateur (appelée avant l'envoi du code)
create function public.username_available(u text) returns boolean
language sql security definer set search_path = public stable as $$
  select not exists (select 1 from public.profiles where lower(username) = lower(u));
$$;
grant execute on function public.username_available(text) to anon, authenticated;
