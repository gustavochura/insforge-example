create policy "public insert"
  on public.sports
  for insert
  with check (true);
