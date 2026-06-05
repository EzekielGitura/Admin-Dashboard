create table if not exists staff_members (
  id bigserial primary key,
  name text not null,
  phone text,
  department text not null,
  role text not null,
  status text not null default 'Active',
  created_at timestamptz not null default now()
);

create table if not exists customers (
  id bigserial primary key,
  owner_name text not null,
  phone text,
  plate_number text not null,
  vehicle_type text not null,
  last_service text,
  created_at timestamptz not null default now()
);

create table if not exists mechanic_jobs (
  id bigserial primary key,
  service_date date not null,
  plate_number text not null,
  owner_name text not null,
  service text not null,
  mechanic text not null,
  amount numeric(12, 2) not null default 0,
  cost numeric(12, 2) not null default 0,
  status text not null default 'Paid',
  created_at timestamptz not null default now()
);

create table if not exists car_wash_jobs (
  id bigserial primary key,
  service_date date not null,
  plate_number text not null,
  owner_name text not null,
  vehicle_type text not null,
  package text not null,
  attendant text not null,
  amount numeric(12, 2) not null default 0,
  cost numeric(12, 2) not null default 0,
  status text not null default 'Paid',
  created_at timestamptz not null default now()
);

create table if not exists parking_sessions (
  id bigserial primary key,
  session_date date not null,
  plate_number text not null,
  owner_name text not null,
  phone text,
  vehicle_type text not null,
  attendant text not null,
  time_in timestamptz not null,
  time_out timestamptz,
  rate numeric(12, 2) not null default 100,
  billable_hours integer not null default 0,
  amount numeric(12, 2) not null default 0,
  status text not null default 'Parked',
  created_at timestamptz not null default now()
);

create table if not exists inventory_items (
  id bigserial primary key,
  part_name text not null,
  category text,
  sku text unique,
  buying_price numeric(12, 2) not null default 0,
  selling_price numeric(12, 2) not null default 0,
  quantity integer not null default 0,
  reorder_level integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists payments (
  id bigserial primary key,
  payment_date date not null,
  department text not null,
  plate_number text,
  customer_name text,
  description text not null,
  staff text not null,
  amount numeric(12, 2) not null default 0,
  cost numeric(12, 2) not null default 0,
  status text not null default 'Paid',
  created_at timestamptz not null default now()
);

create index if not exists payments_department_idx on payments (department);
create index if not exists payments_payment_date_idx on payments (payment_date);
create index if not exists mechanic_jobs_plate_number_idx on mechanic_jobs (plate_number);
create index if not exists car_wash_jobs_plate_number_idx on car_wash_jobs (plate_number);
create index if not exists parking_sessions_plate_number_idx on parking_sessions (plate_number);
create index if not exists inventory_items_part_name_idx on inventory_items (part_name);
