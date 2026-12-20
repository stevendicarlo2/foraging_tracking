create table foraged_item (
  id text primary key,
  user_id text not null references "user" ("id") on delete cascade,
  name text not null,
  genus text,
  notes text,
  created_at integer not null,
  updated_at integer not null
);

create index foraged_item_user_id_idx on foraged_item (user_id, created_at);

create table foraged_item_species (
  item_id text not null references foraged_item (id) on delete cascade,
  position integer not null,
  name text not null,
  primary key (item_id, position)
);

create table foraged_item_month (
  item_id text not null references foraged_item (id) on delete cascade,
  month integer not null check (month between 1 and 12),
  primary key (item_id, month)
);
