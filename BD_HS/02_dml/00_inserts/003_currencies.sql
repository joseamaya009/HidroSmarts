-- ============================================================
-- DATOS INICIALES: MONEDAS
-- ============================================================
INSERT INTO preference.currency (currency_id, code, name, symbol, active) VALUES
    (gen_random_uuid(), 'COP', 'Colombian Peso', '$', TRUE),
    (gen_random_uuid(), 'USD', 'US Dollar', 'US$', TRUE),
    (gen_random_uuid(), 'EUR', 'Euro', '€', TRUE),
    (gen_random_uuid(), 'MXN', 'Mexican Peso', '$', FALSE);