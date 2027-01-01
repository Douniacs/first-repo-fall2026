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

insert into students (name, level, points, photo, bio, color, linkedin)
select v.name, v.level, v.points,
  'https://www.w3schools.com/howto/img_avatar.png',
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.',
  v.color, 'https://www.linkedin.com/'
from (values
  ('John Doe', 13, 5434, '#3015e8'),
  ('Johnny Doe', 14, 5532, '#c83e2b'),
  ('Jack Pap', 26, 3434, '#e6c200'),
  ('Peach Reap', 26, 3434, '#808080')
) as v(name, level, points, color);
