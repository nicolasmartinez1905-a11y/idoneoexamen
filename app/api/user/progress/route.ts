import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    // TODO: Obtener user_id desde JWT en headers
    // const { data: { user } } = await supabase.auth.getUser()

    // TODO: Fetch de public.user_module_progress con módulos
    // const { data: modules, error } = await supabase
    //   .from('user_module_progress')
    //   .select('*, modules(*)')
    //   .eq('user_id', user.id)

    // TODO: Fetch de user_profiles para stats generales
    // const { data: profile, error: profileError } = await supabase
    //   .from('user_profiles')
    //   .select('xp_total, racha_actual, racha_record, aciertos_totales')
    //   .eq('id', user.id)
    //   .single()

    // Mock response
    return NextResponse.json({
      success: true,
      modules: [
        { name: 'CNV y regulación', progress: 75, completado: false, id: 1 },
        { name: 'Renta fija', progress: 60, completado: false, id: 2 },
        { name: 'Renta variable', progress: 45, completado: false, id: 3 },
        { name: 'Fondos', progress: 30, completado: false, id: 4 },
        { name: 'Prevención de lavado', progress: 20, completado: false, id: 5 },
      ],
      stats: {
        xp_total: 2450,
        racha_actual: 7,
        racha_record: 12,
        aciertos_totales: 156,
        simulacros_completados: 12,
      },
    }, { status: 200 });

  } catch (error) {
    console.error('Progress fetch error:', error);
    return NextResponse.json(
      { error: 'Error al obtener progreso' },
      { status: 500 }
    );
  }
}
