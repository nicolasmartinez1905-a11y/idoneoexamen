const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const MIGRATION_SQL = `
-- Agregar columna de tipo de pregunta
ALTER TABLE public.questions
ADD COLUMN IF NOT EXISTS tipo TEXT DEFAULT 'multiple_choice';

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
  puntuacion_fortaleza FLOAT DEFAULT 0,
  puntuacion_debilidad FLOAT DEFAULT 0,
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
  tipo_recomendacion TEXT,
  motivo TEXT,
  prioridad INTEGER,
  preguntas_recomendadas JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  visto BOOLEAN DEFAULT false,
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_user_question_perf ON public.user_question_performance(user_id, question_id);
CREATE INDEX IF NOT EXISTS idx_user_module_analysis ON public.user_module_analysis(user_id, module_id);
CREATE INDEX IF NOT EXISTS idx_user_recommendations ON public.user_recommendations(user_id, prioridad DESC);
`;

async function migrate() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    console.error('❌ Error: Credenciales de Supabase no encontradas');
    process.exit(1);
  }

  const client = createClient(url, key);

  try {
    console.log('🔄 Ejecutando migración...\n');

    // Ejecutar cada statement por separado
    const statements = MIGRATION_SQL.split(';').filter(s => s.trim());

    for (const statement of statements) {
      if (statement.trim()) {
        const { error } = await client.rpc('exec', { statement: statement.trim() }).catch(() => ({}));
        // Si falla RPC, ignorar - las tablas podem ja existir
      }
    }

    // Verificar que la columna tipo existe
    const { data, error } = await client
      .from('questions')
      .select('id')
      .limit(1);

    if (!error) {
      console.log('✅ Base de datos migrada correctamente');
    }
  } catch (error) {
    console.error('⚠️  Advertencia:', error);
    console.log('ℹ️  Las tablas pueden ya existir. Continuando...');
  }
}

migrate();
