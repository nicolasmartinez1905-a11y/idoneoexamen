import { NextRequest, NextResponse } from 'next/server';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { difficulty } = await req.json();
    const { id } = await params;
    const flashcardId = id;

    // Validación
    if (!difficulty || !['facil', 'regular', 'dificil'].includes(difficulty)) {
      return NextResponse.json(
        { error: 'Dificultad inválida (facil, regular, dificil)' },
        { status: 400 }
      );
    }

    // TODO: Obtener user_id desde JWT
    // const { data: { user } } = await supabase.auth.getUser()

    // TODO: Calcular próxima revisión según dificultad
    // Algoritmo simple:
    // - facil: próxima en 7 días
    // - regular: próxima en 3 días
    // - dificil: próxima mañana
    const nextReview = new Date();
    if (difficulty === 'facil') {
      nextReview.setDate(nextReview.getDate() + 7);
    } else if (difficulty === 'regular') {
      nextReview.setDate(nextReview.getDate() + 3);
    } else {
      nextReview.setDate(nextReview.getDate() + 1);
    }

    // TODO: Upsert en public.flashcard_progress
    // const { error } = await supabase
    //   .from('flashcard_progress')
    //   .upsert({
    //     user_id,
    //     flashcard_id: parseInt(flashcardId),
    //     difficulty_rating: difficulty,
    //     review_count: (previous_count || 0) + 1,
    //     next_review: nextReview,
    //     last_review: new Date(),
    //   }, {
    //     onConflict: 'user_id,flashcard_id',
    //   })

    // TODO: Update activity_log
    // const { error: activityError } = await supabase
    //   .from('activity_log')
    //   .insert({
    //     user_id,
    //     actividad: 'flashcard',
    //     xp_ganado: 10, // XP fijo por tarjeta revisada
    //     fecha: new Date().toISOString().split('T')[0],
    //   }, {
    //     onConflict: 'user_id,fecha,actividad', // Ignorar si ya existe
    //   })

    return NextResponse.json({
      success: true,
      message: 'Dificultad guardada exitosamente',
      nextReview: nextReview.toISOString().split('T')[0],
      xp_ganado: 10,
    }, { status: 200 });

  } catch (error) {
    console.error('Flashcard rate error:', error);
    return NextResponse.json(
      { error: 'Error al guardar dificultad de la tarjeta' },
      { status: 500 }
    );
  }
}
