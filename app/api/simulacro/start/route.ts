import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { count = 50, module_id } = await req.json();

    // Validación
    if (!count || count < 1 || count > 100) {
      return NextResponse.json(
        { error: 'Cantidad de preguntas debe estar entre 1 y 100' },
        { status: 400 }
      );
    }

    // TODO: Obtener user_id desde JWT
    // TODO: Fetch de public.questions con filtros opcionales
    // let query = supabase.from('questions').select('*');
    // if (module_id) {
    //   query = query.eq('module_id', module_id);
    // }
    // const { data: questions, error } = await query
    //   .order('id', { ascending: false })
    //   .limit(count);

    // TODO: Crear registro en simulacro_results (estado: 'en_progreso')
    // const { data: simulacro, error: simulacroError } = await supabase
    //   .from('simulacro_results')
    //   .insert({
    //     user_id,
    //     score: null,
    //     correct_answers: null,
    //     tiempo_minutos: null,
    //     respuestas: {},
    //     por_tema: {},
    //     fecha: new Date(),
    //   })
    //   .select('id')
    //   .single()

    // Mock questions (shuffle opciones)
    const mockQuestions = [
      {
        id: 1,
        pregunta: '¿Cuál de las siguientes operaciones requiere autorización previa de la CNV?',
        opciones: [
          'Compra de letras del Tesoro en mercado secundario',
          'Oferta pública de obligaciones negociables',
          'Operación bilateral en MAE entre dos agentes',
          'Suscripción de cuotapartes de un fondo abierto',
        ],
        correcta: 1,
      },
      {
        id: 2,
        pregunta: '¿Cuál es la función principal de la Comisión Nacional de Valores en Argentina?',
        opciones: [
          'Emitir moneda y controlar la inflación',
          'Regular y supervisar el mercado de valores y capitales',
          'Administrar el presupuesto nacional',
          'Controlar el banco central',
        ],
        correcta: 1,
      },
    ];

    // Shuffle opciones para todas las preguntas
    const questionsWithShuffledOptions = mockQuestions.map((q) => {
      const shuffled = [...q.opciones].sort(() => Math.random() - 0.5);
      const newCorrectIndex = shuffled.indexOf(q.opciones[q.correcta]);
      return {
        ...q,
        opciones: shuffled,
        correcta: newCorrectIndex,
      };
    });

    return NextResponse.json({
      success: true,
      simulacro_id: 'mock-simulacro-id',
      questions: questionsWithShuffledOptions,
      tiempo_limite_minutos: 90,
      total_questions: questionsWithShuffledOptions.length,
    }, { status: 200 });

  } catch (error) {
    console.error('Simulacro start error:', error);
    return NextResponse.json(
      { error: 'Error al iniciar simulacro' },
      { status: 500 }
    );
  }
}
