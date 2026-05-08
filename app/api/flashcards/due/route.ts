import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    const module_id = req.nextUrl.searchParams.get('module_id');

    // TODO: Obtener user_id desde JWT
    // const { data: { user } } = await supabase.auth.getUser()

    // TODO: Fetch de flashcards debido (spaced repetition)
    // Lógica: next_review <= now() O next_review IS NULL
    // let query = supabase
    //   .from('flashcard_progress')
    //   .select('*, flashcards(*)')
    //   .eq('user_id', user.id)
    //   .or(`next_review.lte.now(),next_review.is.null`)
    //   .order('next_review', { ascending: true });
    //
    // if (module_id) {
    //   query = query.eq('flashcards.module_id', module_id);
    // }
    //
    // const { data: due_cards, error } = await query

    // Mock flashcards pendientes
    const mockFlashcards = [
      {
        id: 1,
        module_id: 1,
        pregunta: '¿Qué es la CNV?',
        respuesta: 'Comisión Nacional de Valores - Ente regulador del mercado de capitales argentino',
        difficulty_rating: null,
        review_count: 0,
      },
      {
        id: 2,
        module_id: 1,
        pregunta: '¿Cuál es la diferencia entre renta fija y renta variable?',
        respuesta: 'Renta fija: rendimiento predefinido (bonos). Renta variable: rendimiento depende del desempeño (acciones)',
        difficulty_rating: null,
        review_count: 0,
      },
      {
        id: 3,
        module_id: 2,
        pregunta: '¿Qué es un fondo mutualista?',
        respuesta: 'Vehículo de inversión colectivo donde múltiples inversores aportan capital para invertirlo en valores',
        difficulty_rating: null,
        review_count: 0,
      },
    ];

    // Filtrar por módulo si está especificado
    const filtered = module_id
      ? mockFlashcards.filter((f) => f.module_id === parseInt(module_id))
      : mockFlashcards;

    return NextResponse.json({
      success: true,
      flashcards: filtered,
      total_due: filtered.length,
    }, { status: 200 });

  } catch (error) {
    console.error('Flashcards due fetch error:', error);
    return NextResponse.json(
      { error: 'Error al obtener flashcards pendientes' },
      { status: 500 }
    );
  }
}
