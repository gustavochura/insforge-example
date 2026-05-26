create table public.sports (
  id   serial primary key,
  name text not null
);

alter table public.sports enable row level security;

create policy "public read"
  on public.sports
  for select
  using (true);

insert into public.sports (name) values
  ('basketball'),
  ('soccer'),
  ('tennis');
