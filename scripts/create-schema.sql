-- SOIDONEO Database Schema
-- Run this in Supabase SQL Editor

-- 1. User Profiles (extend Supabase Auth)
CREATE TABLE IF NOT EXISTS public.user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE,
  nombre TEXT,
  apellido TEXT,
  ciudad TEXT,
  plan TEXT DEFAULT 'free', -- 'free' | 'pro'
  xp_total INTEGER DEFAULT 0,
  racha_actual INTEGER DEFAULT 0,
  racha_record INTEGER DEFAULT 0,
  aciertos_totales INTEGER DEFAULT 0,
  simulacros_completados INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 2. Modules (Temarios)
CREATE TABLE IF NOT EXISTS public.modules (
  id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL,
  descripcion TEXT,
  icono TEXT,
  orden INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 3. Questions (Banco de preguntas)
CREATE TABLE IF NOT EXISTS public.questions (
  id SERIAL PRIMARY KEY,
  module_id INTEGER REFERENCES public.modules(id),
  pregunta TEXT NOT NULL,
  opciones JSONB,
  respuesta_correcta INTEGER,
  explicacion TEXT,
  dificultad TEXT DEFAULT 'media',
  created_at TIMESTAMP DEFAULT NOW()
);

-- 4. Flashcards
CREATE TABLE IF NOT EXISTS public.flashcards (
  id SERIAL PRIMARY KEY,
  module_id INTEGER REFERENCES public.modules(id),
  pregunta TEXT NOT NULL,
  respuesta TEXT NOT NULL,
  dificultad TEXT DEFAULT 'regular',
  tags TEXT[],
  created_at TIMESTAMP DEFAULT NOW()
);

-- 5. Flashcard Progress
CREATE TABLE IF NOT EXISTS public.flashcard_progress (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  flashcard_id INTEGER REFERENCES public.flashcards(id),
  last_review TIMESTAMP,
  difficulty_rating TEXT DEFAULT 'regular',
  review_count INTEGER DEFAULT 0,
  next_review TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 6. Simulacro Results
CREATE TABLE IF NOT EXISTS public.simulacro_results (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  score INTEGER,
  total_questions INTEGER DEFAULT 50,
  correct_answers INTEGER,
  tiempo_minutos INTEGER,
  fecha TIMESTAMP DEFAULT NOW(),
  respuestas JSONB,
  por_tema JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 7. User Module Progress
CREATE TABLE IF NOT EXISTS public.user_module_progress (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  module_id INTEGER REFERENCES public.modules(id),
  progreso_porcentaje INTEGER DEFAULT 0,
  completado BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, module_id)
);

-- 8. Activity Log (Para heatmap)
CREATE TABLE IF NOT EXISTS public.activity_log (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  actividad TEXT,
  xp_ganado INTEGER DEFAULT 0,
  fecha DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, fecha, actividad)
);

-- 9. Create Indexes
CREATE INDEX IF NOT EXISTS idx_questions_module ON public.questions(module_id);
CREATE INDEX IF NOT EXISTS idx_simulacro_user_date ON public.simulacro_results(user_id, fecha);
CREATE INDEX IF NOT EXISTS idx_activity_user ON public.activity_log(user_id);
CREATE INDEX IF NOT EXISTS idx_flashcard_progress_user ON public.flashcard_progress(user_id);

-- 10. Enable RLS
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.simulacro_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flashcard_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_module_progress ENABLE ROW LEVEL SECURITY;

-- 11. RLS Policies
-- user_profiles: Users can only read their own profile
CREATE POLICY "Users can read own profile"
ON public.user_profiles FOR SELECT
USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
ON public.user_profiles FOR UPDATE
USING (auth.uid() = id);

-- simulacro_results: Users can only see their own results
CREATE POLICY "Users can read own simulacro results"
ON public.simulacro_results FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own simulacro results"
ON public.simulacro_results FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- activity_log: Users can only see their own activity
CREATE POLICY "Users can read own activity"
ON public.activity_log FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own activity"
ON public.activity_log FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- flashcard_progress: Users can only see their own progress
CREATE POLICY "Users can read own flashcard progress"
ON public.flashcard_progress FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own flashcard progress"
ON public.flashcard_progress FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own flashcard progress"
ON public.flashcard_progress FOR UPDATE
USING (auth.uid() = user_id);

-- user_module_progress: Users can only see their own progress
CREATE POLICY "Users can read own module progress"
ON public.user_module_progress FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own module progress"
ON public.user_module_progress FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own module progress"
ON public.user_module_progress FOR UPDATE
USING (auth.uid() = user_id);

-- 12. Seed Data (Modules)
INSERT INTO public.modules (nombre, descripcion, icono, orden) VALUES
  ('CNV y regulación', 'Comisión Nacional de Valores, regulación y normativas del mercado de capitales', 'book-open', 1),
  ('Renta fija', 'Bonos, letras, obligaciones negociables y otros instrumentos de renta fija', 'layers', 2),
  ('Renta variable', 'Acciones, opciones y otros instrumentos de renta variable', 'trending-up', 3),
  ('Fondos', 'Fondos mutuales, fondos comunes de inversión y fondos de inversión cerrados', 'pie-chart', 4),
  ('Prevención de lavado', 'Prevención de lavado de dinero, UIF y cumplimiento regulatorio', 'shield-alert', 5)
ON CONFLICT DO NOTHING;

-- 13. Seed Sample Questions (CNV Module)
INSERT INTO public.questions (module_id, pregunta, opciones, respuesta_correcta, explicacion, dificultad) VALUES
  (
    1,
    '¿Cuál de las siguientes operaciones requiere autorización previa de la Comisión Nacional de Valores?',
    '[
      {"letra": "A", "texto": "Compra de letras del Tesoro en mercado secundario", "correcta": false},
      {"letra": "B", "texto": "Oferta pública de obligaciones negociables", "correcta": true},
      {"letra": "C", "texto": "Operación bilateral en MAE entre dos agentes", "correcta": false},
      {"letra": "D", "texto": "Suscripción de cuotapartes de un fondo abierto", "correcta": false}
    ]',
    1,
    'La oferta pública de ON requiere autorización CNV (Ley 26.831, art. 81). Las otras son operaciones de mercado secundario o suscripción que ya operan bajo autorización vigente.',
    'media'
  ),
  (
    1,
    '¿Cuál es la función principal de la Comisión Nacional de Valores en Argentina?',
    '[
      {"letra": "A", "texto": "Emitir moneda y controlar la inflación", "correcta": false},
      {"letra": "B", "texto": "Regular y supervisar el mercado de valores y capitales", "correcta": true},
      {"letra": "C", "texto": "Administrar el presupuesto nacional", "correcta": false},
      {"letra": "D", "texto": "Controlar el banco central", "correcta": false}
    ]',
    1,
    'La CNV es el organismo regulador del mercado de capitales argentino, a cargo de la supervisión de valores, fondos y entidades participantes.',
    'facil'
  )
ON CONFLICT DO NOTHING;

-- Done!
