CREATE TABLE categories (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  color TEXT NOT NULL DEFAULT '#3B82F6',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE expenses (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  amount DOUBLE PRECISION NOT NULL,
  category_id BIGINT NOT NULL REFERENCES categories(id),
  description TEXT,
  expense_date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

INSERT INTO categories (name, color) VALUES 
  ('Makanan', '#EF4444'),
  ('Transportasi', '#3B82F6'),
  ('Belanja', '#10B981'),
  ('Hiburan', '#F59E0B'),
  ('Kesehatan', '#8B5CF6'),
  ('Lainnya', '#6B7280');
