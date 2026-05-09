-- ================================================
-- Actualizar tabla de preguntas para soportar múltiples tipos
-- ================================================

-- Agregar columna de tipo de pregunta
ALTER TABLE public.questions
ADD COLUMN IF NOT EXISTS tipo TEXT DEFAULT 'multiple_choice';
-- Valores posibles: 'multiple_choice', 'verdadero_falso', 'completar'

-- Crear tabla para rastrear desempeño del usuario por pregunta
CREATE TABLE IF NOT EXISTS public.user_question_performance (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  question_id INTEGER REFERENCES public.questions(id) ON DELETE CASCADE,
  respondida BOOLEAN DEFAULT false,
  es_correcta BOOLEAN,
  tiempo_segundos INTEGER,
  intentos INTEGER DEFAULT 1,
  fecha_ultima_respuesta TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, question_id)
);

-- Crear tabla para análisis de módulos por usuario
CREATE TABLE IF NOT EXISTS public.user_module_analysis (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  module_id INTEGER REFERENCES public.modules(id) ON DELETE CASCADE,
  total_preguntas INTEGER DEFAULT 0,
  preguntas_correctas INTEGER DEFAULT 0,
  porcentaje_acierto FLOAT DEFAULT 0,
  puntuacion_fortaleza FLOAT DEFAULT 0, -- 0-100: qué tan fuerte es este tema
  puntuacion_debilidad FLOAT DEFAULT 0, -- 0-100: qué tan débil es este tema
  intentos_totales INTEGER DEFAULT 0,
  ultimo_intento TIMESTAMP,
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, module_id)
);

-- Crear tabla de recomendaciones personalizadas
CREATE TABLE IF NOT EXISTS public.user_recommendations (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  module_id INTEGER REFERENCES public.modules(id),
  tipo_recomendacion TEXT, -- 'repaso_urgente', 'practica_adicional', 'profundizar'
  motivo TEXT,
  prioridad INTEGER, -- 1-10, 10 es más urgente
  preguntas_recomendadas JSONB, -- IDs de preguntas para practicar
  created_at TIMESTAMP DEFAULT NOW(),
  visto BOOLEAN DEFAULT false,
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_user_question_perf ON public.user_question_performance(user_id, question_id);
CREATE INDEX IF NOT EXISTS idx_user_module_analysis ON public.user_module_analysis(user_id, module_id);
CREATE INDEX IF NOT EXISTS idx_user_recommendations ON public.user_recommendations(user_id, prioridad DESC);

-- RLS Policies
ALTER TABLE public.user_question_performance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_module_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_recommendations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can see their own performance"
ON public.user_question_performance
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can see their own module analysis"
ON public.user_module_analysis
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can see their own recommendations"
ON public.user_recommendations
FOR SELECT
USING (auth.uid() = user_id);
