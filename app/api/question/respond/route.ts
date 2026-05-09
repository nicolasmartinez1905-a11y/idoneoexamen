import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(req: NextRequest) {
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

    const { question_id, respuesta_usuario, es_correcta, tiempo_segundos } = await req.json();

    if (!question_id || es_correcta === undefined) {
      return NextResponse.json(
        { error: 'Parámetros inválidos' },
        { status: 400 }
      );
    }

    // Obtener información de la pregunta
    const { data: question } = await supabase
      .from('questions')
      .select('module_id')
      .eq('id', question_id)
      .single();

    if (!question) {
      return NextResponse.json({ error: 'Pregunta no encontrada' }, { status: 404 });
    }

    // Guardar o actualizar desempeño de la pregunta
    const { data: existingPerf } = await supabase
      .from('user_question_performance')
      .select('intentos')
      .eq('user_id', user.id)
      .eq('question_id', question_id)
      .single();

    const intentos = (existingPerf?.intentos || 0) + 1;

    await supabase.from('user_question_performance').upsert({
      user_id: user.id,
      question_id,
      respondida: true,
      es_correcta,
      tiempo_segundos: tiempo_segundos || 0,
      intentos,
      fecha_ultima_respuesta: new Date().toISOString()
    }, {
      onConflict: 'user_id,question_id'
    });

    // Recalcular análisis del módulo
    const { data: allQuestionsInModule } = await supabase
      .from('questions')
      .select('id')
      .eq('module_id', question.module_id);

    const questionIds = allQuestionsInModule?.map(q => q.id) || [];

    const { data: performance } = await supabase
      .from('user_question_performance')
      .select('es_correcta')
      .eq('user_id', user.id)
      .in('question_id', questionIds);

    const totalPreguntas = questionIds.length;
    const preguntasCorrectas = performance?.filter(p => p.es_correcta).length || 0;
    const porcentajeAcierto = totalPreguntas > 0
      ? Math.round((preguntasCorrectas / totalPreguntas) * 100)
      : 0;

    // Calcular fortaleza/debilidad
    let puntuacionFortaleza = 0;
    let puntuacionDebilidad = 0;

    if (porcentajeAcierto >= 80) {
      puntuacionFortaleza = 100;
      puntuacionDebilidad = 0;
    } else if (porcentajeAcierto >= 60) {
      puntuacionFortaleza = 60;
      puntuacionDebilidad = 30;
    } else if (porcentajeAcierto >= 40) {
      puntuacionFortaleza = 30;
      puntuacionDebilidad = 70;
    } else {
      puntuacionFortaleza = 0;
      puntuacionDebilidad = 100;
    }

    // Guardar análisis del módulo
    await supabase.from('user_module_analysis').upsert({
      user_id: user.id,
      module_id: question.module_id,
      total_preguntas: totalPreguntas,
      preguntas_correctas: preguntasCorrectas,
      porcentaje_acierto: porcentajeAcierto,
      puntuacion_fortaleza: puntuacionFortaleza,
      puntuacion_debilidad: puntuacionDebilidad,
      intentos_totales: (performance?.length || 0) * 1,
      ultimo_intento: new Date().toISOString()
    }, {
      onConflict: 'user_id,module_id'
    });

    return NextResponse.json({
      success: true,
      es_correcta,
      analisisModulo: {
        porcentajeAcierto,
        preguntasCorrectas,
        totalPreguntas,
        fortaleza: puntuacionFortaleza,
        debilidad: puntuacionDebilidad
      }
    });
  } catch (error) {
    console.error('Error al guardar respuesta:', error);
    return NextResponse.json(
      { error: 'Error al procesar respuesta' },
      { status: 500 }
    );
  }
}
