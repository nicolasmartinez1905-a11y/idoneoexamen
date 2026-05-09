import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    const token = authHeader.split(' ')[1];
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    if (authError || !user) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    // Obtener análisis de cada módulo
    const { data: moduleAnalysis } = await supabase
      .from('user_module_analysis')
      .select('*, modules(nombre, descripcion)')
      .eq('user_id', user.id)
      .order('puntuacion_debilidad', { ascending: false });

    // Obtener desempeño general
    const { data: allPerformance } = await supabase
      .from('user_question_performance')
      .select('es_correcta')
      .eq('user_id', user.id);

    const totalPreguntas = allPerformance?.length || 0;
    const preguntasCorrectas = allPerformance?.filter(p => p.es_correcta).length || 0;
    const porcentajeGlobal = totalPreguntas > 0
      ? Math.round((preguntasCorrectas / totalPreguntas) * 100)
      : 0;

    // Identificar puntos débiles y fuertes
    const debiles = moduleAnalysis?.filter(m => m.porcentaje_acierto < 60).slice(0, 3) || [];
    const fuertes = moduleAnalysis?.filter(m => m.porcentaje_acierto >= 80).slice(0, 3) || [];

    return NextResponse.json({
      success: true,
      resumen: {
        porcentajeGlobal,
        preguntasCorrectas,
        totalPreguntas,
        modulosEstudiados: moduleAnalysis?.length || 0
      },
      modulos: moduleAnalysis,
      puntosDebiles: debiles,
      puntosFuertes: fuertes
    });
  } catch (error) {
    console.error('Error en análisis:', error);
    return NextResponse.json(
      { error: 'Error al obtener análisis' },
      { status: 500 }
    );
  }
}
