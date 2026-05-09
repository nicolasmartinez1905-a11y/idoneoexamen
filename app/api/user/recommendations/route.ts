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

    // Obtener análisis del usuario
    const { data: moduleAnalysis } = await supabase
      .from('user_module_analysis')
      .select('module_id, porcentaje_acierto, intentos_totales')
      .eq('user_id', user.id);

    const recomendaciones = [];

    if (moduleAnalysis) {
      for (const modulo of moduleAnalysis) {
        let tipo = 'practica_adicional';
        let prioridad = 5;
        let motivo = 'Módulo con desempeño normal';

        if (modulo.porcentaje_acierto < 40) {
          tipo = 'repaso_urgente';
          prioridad = 10;
          motivo = `Desempeño crítico: ${modulo.porcentaje_acierto}%. Necesitas repaso inmediato.`;
        } else if (modulo.porcentaje_acierto < 60) {
          tipo = 'repaso_urgente';
          prioridad = 8;
          motivo = `Desempeño bajo: ${modulo.porcentaje_acierto}%. Requiere práctica adicional.`;
        } else if (modulo.porcentaje_acierto >= 80) {
          tipo = 'profundizar';
          prioridad = 3;
          motivo = `Buen desempeño: ${modulo.porcentaje_acierto}%. Proporciona desafíos avanzados.`;
        }

        // Obtener preguntas para practicar
        const { data: questions } = await supabase
          .from('questions')
          .select('id')
          .eq('module_id', modulo.module_id)
          .limit(5);

        const preguntasIds = questions?.map(q => q.id) || [];

        recomendaciones.push({
          module_id: modulo.module_id,
          tipo,
          motivo,
          prioridad,
          preguntas_recomendadas: preguntasIds
        });
      }
    }

    // Ordenar por prioridad
    recomendaciones.sort((a, b) => b.prioridad - a.prioridad);

    // Guardar recomendaciones
    if (recomendaciones.length > 0) {
      for (const rec of recomendaciones) {
        await supabase
          .from('user_recommendations')
          .upsert({
            user_id: user.id,
            module_id: rec.module_id,
            tipo_recomendacion: rec.tipo,
            motivo: rec.motivo,
            prioridad: rec.prioridad,
            preguntas_recomendadas: JSON.stringify(rec.preguntas_recomendadas)
          }, {
            onConflict: 'user_id,module_id'
          });
      }
    }

    return NextResponse.json({
      success: true,
      recomendaciones,
      total: recomendaciones.length
    });
  } catch (error) {
    console.error('Error en recomendaciones:', error);
    return NextResponse.json(
      { error: 'Error al generar recomendaciones' },
      { status: 500 }
    );
  }
}
