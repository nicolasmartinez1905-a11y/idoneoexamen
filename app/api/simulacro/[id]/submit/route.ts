import { NextRequest, NextResponse } from 'next/server';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { respuestas, tiempo_usado } = await req.json();
    const { id } = await params;
    const simulacroId = id;

    // Validación
    if (!respuestas || !Array.isArray(respuestas)) {
      return NextResponse.json(
        { error: 'Respuestas inválidas' },
        { status: 400 }
      );
    }

    // TODO: Obtener user_id desde JWT
    // TODO: Fetch de las preguntas del simulacro original para verificar respuestas correctas
    // const { data: simulacro, error: fetchError } = await supabase
    //   .from('simulacro_results')
    //   .select('*')
    //   .eq('id', simulacroId)
    //   .single()

    // TODO: Fetch de preguntas del simulacro
    // const { data: questions, error: questionsError } = await supabase
    //   .from('questions')
    //   .select('*')
    //   .in('id', respuestas.map(r => r.question_id))

    // Mock: Simular cálculo de respuestas correctas
    const totalQuestions = respuestas.length || 50;
    const correctAnswers = Math.floor(totalQuestions * (50 + Math.random() * 40) / 100); // Entre 50% y 90%
    const score = Math.round((correctAnswers / totalQuestions) * 100);
    const xpGanado = correctAnswers * 10;

    // Mock: Cálculo por tema
    const porTema = {
      'CNV y regulación': { correct: 10, total: 15 },
      'Renta fija': { correct: 8, total: 10 },
      'Renta variable': { correct: 5, total: 10 },
      'Fondos': { correct: 3, total: 8 },
      'Prevención de lavado': { correct: 2, total: 7 },
    };

    // TODO: Update simulacro_results
    // const { error: updateError } = await supabase
    //   .from('simulacro_results')
    //   .update({
    //     score,
    //     correct_answers: correctAnswers,
    //     tiempo_minutos: tiempo_usado,
    //     respuestas,
    //     por_tema: porTema,
    //   })
    //   .eq('id', simulacroId)

    // TODO: Update user_profiles (xp_total, racha_actual)
    // const { error: profileError } = await supabase
    //   .from('user_profiles')
    //   .update({
    //     xp_total: user.xp_total + xpGanado,
    //     // TODO: Incrementar racha_actual si es mismo día
    //   })
    //   .eq('id', user.id)

    // TODO: Insert activity_log
    // const { error: activityError } = await supabase
    //   .from('activity_log')
    //   .insert({
    //     user_id,
    //     actividad: 'simulacro',
    //     xp_ganado: xpGanado,
    //     fecha: new Date().toISOString().split('T')[0],
    //   })

    return NextResponse.json({
      success: true,
      result: {
        score,
        correct_answers: correctAnswers,
        total_questions: totalQuestions,
        tiempo_usado_minutos: tiempo_usado,
        xp_ganado: xpGanado,
        por_tema: porTema,
      },
    }, { status: 200 });

  } catch (error) {
    console.error('Simulacro submit error:', error);
    return NextResponse.json(
      { error: 'Error al guardar resultado del simulacro' },
      { status: 500 }
    );
  }
}
