-- ============================================================
-- DATOS INICIALES: IDIOMAS
-- ============================================================
INSERT INTO preference.language (language_id, code, name, active) VALUES
    (gen_random_uuid(), 'es', 'Español', TRUE),
    (gen_random_uuid(), 'en', 'English', TRUE);