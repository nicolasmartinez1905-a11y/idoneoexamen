-- ============================================
-- SOIDONEO v2 - Database Schema
-- ============================================
-- Ejecuta estos comandos en Supabase SQL Editor
-- ============================================

-- 1. CREAR TABLA: Módulos (Temarios)
CREATE TABLE IF NOT EXISTS public.modules (
  id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL UNIQUE,
  descripcion TEXT,
  icono TEXT,
  orden INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insertar módulos
INSERT INTO public.modules (nombre, descripcion, icono, orden) VALUES
  ('CNV y regulación', 'Comisión Nacional de Valores y regulación del mercado', '📋', 1),
  ('Renta fija', 'Bonos, letras y otros instrumentos de renta fija', '📊', 2),
  ('Renta variable', 'Acciones y otros instrumentos de renta variable', '📈', 3),
  ('Fondos', 'Fondos mutuales, fondos comunes y otros fondos de inversión', '💰', 4),
  ('Prevención de lavado', 'Prevención de lavado de dinero y financiamiento del terrorismo', '🚨', 5)
ON CONFLICT DO NOTHING;

-- 2. CREAR TABLA: Preguntas del Simulacro
CREATE TABLE IF NOT EXISTS public.questions (
  id SERIAL PRIMARY KEY,
  module_id INTEGER NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
  pregunta TEXT NOT NULL,
  opciones JSONB NOT NULL, -- [{"texto": "...", "correcta": false}, ...]
  respuesta_correcta INTEGER, -- índice de la opción correcta (0-3)
  explicacion TEXT,
  dificultad TEXT DEFAULT 'media', -- 'facil', 'media', 'dificil'
  tags TEXT[], -- Para búsquedas
  created_at TIMESTAMP DEFAULT NOW()
);

-- Crear índices para preguntas
CREATE INDEX IF NOT EXISTS idx_questions_module ON public.questions(module_id);
CREATE INDEX IF NOT EXISTS idx_questions_dificultad ON public.questions(dificultad);

-- Insertar preguntas de ejemplo (mínimo 2 para testing)
INSERT INTO public.questions (module_id, pregunta, opciones, respuesta_correcta, explicacion, dificultad, tags)
VALUES
  (
    1,
    '¿Cuál de las siguientes operaciones requiere autorización previa de la CNV?',
    '[
      {"texto": "Compra de letras del Tesoro en mercado secundario", "correcta": false},
      {"texto": "Oferta pública de obligaciones negociables", "correcta": true},
      {"texto": "Operación bilateral en MAE entre dos agentes", "correcta": false},
      {"texto": "Suscripción de cuotapartes de un fondo abierto", "correcta": false}
    ]'::jsonb,
    1,
    'Las ofertas públicas de valores requieren autorización previa de la CNV según la Ley de Mercado de Capitales.',
    'media',
    ARRAY['CNV', 'oferta pública', 'autorización']
  ),
  (
    1,
    '¿Cuál es la función principal de la Comisión Nacional de Valores en Argentina?',
    '[
      {"texto": "Emitir moneda y controlar la inflación", "correcta": false},
      {"texto": "Regular y supervisar el mercado de valores y capitales", "correcta": true},
      {"texto": "Administrar el presupuesto nacional", "correcta": false},
      {"texto": "Controlar el banco central", "correcta": false}
    ]'::jsonb,
    1,
    'La CNV es el organismo regulador del mercado de valores argentino.',
    'facil',
    ARRAY['CNV', 'función', 'regulación']
  );

-- 3. CREAR TABLA: Flashcards
CREATE TABLE IF NOT EXISTS public.flashcards (
  id SERIAL PRIMARY KEY,
  module_id INTEGER NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
  pregunta TEXT NOT NULL,
  respuesta TEXT NOT NULL,
  dificultad TEXT DEFAULT 'regular', -- 'facil', 'regular', 'dificil'
  tags TEXT[],
  created_at TIMESTAMP DEFAULT NOW()
);

-- Crear índice para flashcards
CREATE INDEX IF NOT EXISTS idx_flashcards_module ON public.flashcards(module_id);

-- Insertar flashcards de ejemplo
INSERT INTO public.flashcards (module_id, pregunta, respuesta, dificultad, tags)
VALUES
  (1, '¿Qué es la CNV?', 'Comisión Nacional de Valores - Ente regulador del mercado de capitales argentino', 'facil', ARRAY['CNV', 'definición']),
  (2, '¿Cuál es la diferencia entre renta fija y renta variable?', 'Renta fija: rendimiento predefinido (bonos). Renta variable: rendimiento depende del desempeño (acciones)', 'regular', ARRAY['renta', 'conceptos']),
  (3, '¿Qué es un fondo mutualista?', 'Vehículo de inversión colectivo donde múltiples inversores aportan capital para invertirlo en valores', 'regular', ARRAY['fondos', 'inversión']);

-- 4. CREAR TABLA: Progreso de Flashcards por Usuario
CREATE TABLE IF NOT EXISTS public.flashcard_progress (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  flashcard_id INTEGER NOT NULL REFERENCES public.flashcards(id) ON DELETE CASCADE,
  last_review TIMESTAMP,
  difficulty_rating TEXT DEFAULT 'regular', -- 'facil', 'regular', 'dificil'
  review_count INTEGER DEFAULT 0,
  next_review TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, flashcard_id)
);

-- Crear índice
CREATE INDEX IF NOT EXISTS idx_flashcard_progress_user ON public.flashcard_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_flashcard_progress_next_review ON public.flashcard_progress(next_review);

-- 5. CREAR TABLA: Resultados de Simulacros
CREATE TABLE IF NOT EXISTS public.simulacro_results (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  score INTEGER, -- 0-100
  total_questions INTEGER DEFAULT 50,
  correct_answers INTEGER,
  tiempo_minutos INTEGER,
  fecha TIMESTAMP DEFAULT NOW(),
  respuestas JSONB, -- { question_id: answer_index }
  por_tema JSONB, -- { module_name: { correct: 5, total: 10 } }
  created_at TIMESTAMP DEFAULT NOW()
);

-- Crear índices
CREATE INDEX IF NOT EXISTS idx_simulacro_user ON public.simulacro_results(user_id);
CREATE INDEX IF NOT EXISTS idx_simulacro_fecha ON public.simulacro_results(fecha);

-- 6. CREAR TABLA: Progreso de Módulos por Usuario
CREATE TABLE IF NOT EXISTS public.user_module_progress (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  module_id INTEGER NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
  progreso_porcentaje INTEGER DEFAULT 0,
  completado BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, module_id)
);

-- Crear índice
CREATE INDEX IF NOT EXISTS idx_user_module_progress_user ON public.user_module_progress(user_id);

-- 7. CREAR TABLA: Log de Actividad (para Heatmap)
CREATE TABLE IF NOT EXISTS public.activity_log (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  actividad TEXT, -- 'simulacro', 'flashcard', 'leccion'
  xp_ganado INTEGER DEFAULT 0,
  fecha DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, fecha, actividad)
);

-- Crear índice
CREATE INDEX IF NOT EXISTS idx_activity_user ON public.activity_log(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_fecha ON public.activity_log(fecha);

-- 8. CREAR TABLA: Perfil de Usuario (Extensión de auth.users)
CREATE TABLE IF NOT EXISTS public.user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE,
  nombre TEXT,
  apellido TEXT,
  ciudad TEXT,
  avatar_url TEXT,
  plan TEXT DEFAULT 'free', -- 'free', 'pro', 'premium'
  xp_total INTEGER DEFAULT 0,
  racha_actual INTEGER DEFAULT 0,
  racha_record INTEGER DEFAULT 0,
  aciertos_totales INTEGER DEFAULT 0,
  simulacros_completados INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Crear índice
CREATE INDEX IF NOT EXISTS idx_user_profiles_email ON public.user_profiles(email);

-- ============================================
-- HABILITAR ROW LEVEL SECURITY (RLS)
-- ============================================

ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.simulacro_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flashcard_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_module_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_log ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Users can only see their own profile
CREATE POLICY "Users can view own profile"
  ON public.user_profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.user_profiles FOR UPDATE
  USING (auth.uid() = id);

-- RLS Policy: Users can only see their own simulacro results
CREATE POLICY "Users can view own simulacro results"
  ON public.simulacro_results FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own simulacro results"
  ON public.simulacro_results FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- RLS Policy: Users can only see their own flashcard progress
CREATE POLICY "Users can view own flashcard progress"
  ON public.flashcard_progress FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own flashcard progress"
  ON public.flashcard_progress FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own flashcard progress"
  ON public.flashcard_progress FOR UPDATE
  USING (auth.uid() = user_id);

-- RLS Policy: Users can only see their own module progress
CREATE POLICY "Users can view own module progress"
  ON public.user_module_progress FOR SELECT
  USING (auth.uid() = user_id);

-- RLS Policy: Users can only see their own activity
CREATE POLICY "Users can view own activity"
  ON public.activity_log FOR SELECT
  USING (auth.uid() = user_id);

-- ============================================
-- CREAR FUNCIÓN: Crear perfil al registrarse
-- ============================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_profiles (id, email, nombre, apellido)
  VALUES (new.id, new.email, '', '');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger: Crear perfil automáticamente
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- ============================================
-- DONE!
-- ============================================
-- Schema listo para usar
-- Ahora necesitas:
-- 1. Obtener NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY
-- 2. Agregar a .env.local
-- 3. Actualizar los API routes para usar Supabase en lugar de mock data
