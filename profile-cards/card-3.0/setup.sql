-- Paste all of this in the Supabase SQL Editor and click Run (once).
create table students (
  id bigint generated always as identity primary key,
  name text not null,
  level int not null,
  points int not null default 0,
  photo text not null,
  bio text not null,
  color text not null,
  linkedin text not null
);

-- Security: visitors can read the cards and change points, nothing else.
alter table students enable row level security;
revoke all on students from anon, authenticated;
grant select on students to anon, authenticated;
grant update (points) on students to anon, authenticated;

create policy "Anyone can read students"
on students for select to anon, authenticated using (true);

create policy "Anyone can update points"
on students for update to anon, authenticated using (true) with check (true);

insert into students (name, level, points, color, photo, bio, linkedin) values
  ('Jim Smith', 13, 13154, '#9BB8D3', 'https://cdn-icons-png.flaticon.com/512/6997/6997668.png',
   'Full-stack learner building dynamic web apps without hard-coded arrays.', 'https://www.linkedin.com/'),
  ('Mark Anthony', 22, 29378, '#9BC1A8', 'https://cdn-icons-png.flaticon.com/512/6997/6997551.png',
   'Community mentor supporting developers in mastering modern web tools.', 'https://www.linkedin.com/'),
  ('Women In Tech', 14, 6998, '#F2C6B4', 'https://cdn-icons-png.flaticon.com/512/6997/6997662.png',
   'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus.', 'https://www.linkedin.com/'),
  ('Jane Doe', 11, 10153, '#E8A2A8', 'https://cdn-icons-png.flaticon.com/512/11498/11498793.png',
   'Passionate frontend developer exploring cloud databases with Supabase and JavaScript.', 'https://www.linkedin.com/');
