-- Apply once, in the dedicated project. No owner until explicitly provisioned.
begin;
create schema zeven_private;
revoke all on schema zeven_private from public, anon, authenticated;
create table zeven_private.owner (
  singleton boolean primary key default true check (singleton),
  user_id uuid unique not null references auth.users(id) on delete cascade
);
revoke all on zeven_private.owner from public, anon, authenticated;
alter table zeven_private.owner enable row level security;
grant usage on schema zeven_private to authenticated;
grant select (user_id) on zeven_private.owner to authenticated;
create policy owner_self on zeven_private.owner for select to authenticated
  using (user_id = (select auth.uid()));

create function public.zeven_is_owner() returns boolean
language sql stable security invoker set search_path = ''
as $$ select exists(select 1 from zeven_private.owner where user_id = (select auth.uid())) $$;
revoke all on function public.zeven_is_owner() from public, anon, authenticated;
grant execute on function public.zeven_is_owner() to authenticated;

create table public.zeven_articles (
  slug text primary key default gen_random_uuid()::text
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug) <= 128),
  section text not null check (section in ('reviews','short-posts')),
  title text not null check (length(trim(title)) > 0),
  published_at date not null,
  markdown text not null check (length(trim(markdown)) > 0),
  images jsonb not null default '{}' check (jsonb_typeof(images) = 'object'),
  is_public boolean not null default false,
  revision uuid not null default gen_random_uuid()
);
create function zeven_private.new_revision() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.revision := gen_random_uuid();
  return new;
end $$;
revoke all on function zeven_private.new_revision() from public, anon, authenticated;
create trigger refresh_revision before update on public.zeven_articles
  for each row execute function zeven_private.new_revision();

alter table public.zeven_articles enable row level security;
revoke all on public.zeven_articles from public, anon, authenticated;
grant select on public.zeven_articles to anon, authenticated;
grant update (is_public) on public.zeven_articles to authenticated;
create policy public_pages on public.zeven_articles for select to anon
  using (is_public);
create policy owner_library on public.zeven_articles for select to authenticated
  using (is_public or (select public.zeven_is_owner()));
create policy owner_visibility on public.zeven_articles for update to authenticated
  using ((select public.zeven_is_owner())) with check ((select public.zeven_is_owner()));
commit;
