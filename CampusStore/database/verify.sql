SELECT table_name, column_name, data_type, is_nullable, is_identity, column_default
FROM information_schema.columns
WHERE table_schema = 'public' AND table_name IN ('category', 'products')
ORDER BY table_name, ordinal_position;

SELECT tablename, rowsecurity AS rls_enabled
FROM pg_tables
WHERE schemaname = 'public' AND tablename IN ('category', 'products')
ORDER BY tablename;
