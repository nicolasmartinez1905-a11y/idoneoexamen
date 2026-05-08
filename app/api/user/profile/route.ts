import { NextRequest, NextResponse } from 'next/server';

// GET /api/user/profile - Fetch perfil del usuario
export async function GET(req: NextRequest) {
  try {
    // TODO: Obtener user_id desde JWT en headers
    // const { data: { user } } = await supabase.auth.getUser()

    // TODO: Fetch de public.user_profiles
    // const { data: profile, error } = await supabase
    //   .from('user_profiles')
    //   .select('*')
    //   .eq('id', user.id)
    //   .single()

    // Mock response
    return NextResponse.json({
      success: true,
      profile: {
        id: 'mock-user-id',
        email: 'juan@example.com',
        nombre: 'Juan',
        apellido: 'García',
        ciudad: 'Buenos Aires',
        plan: 'free',
        xp_total: 2450,
        racha_actual: 7,
        racha_record: 12,
        aciertos_totales: 156,
        simulacros_completados: 12,
      },
    }, { status: 200 });

  } catch (error) {
    console.error('Profile fetch error:', error);
    return NextResponse.json(
      { error: 'Error al obtener perfil' },
      { status: 500 }
    );
  }
}

// PUT /api/user/profile - Update perfil del usuario
export async function PUT(req: NextRequest) {
  try {
    const { nombre, apellido, ciudad } = await req.json();

    // TODO: Obtener user_id desde JWT
    // TODO: Validar que el usuario esté autenticado

    // TODO: Update public.user_profiles
    // const { error } = await supabase
    //   .from('user_profiles')
    //   .update({
    //     nombre,
    //     apellido,
    //     ciudad,
    //     updated_at: new Date().toISOString(),
    //   })
    //   .eq('id', user.id)

    // Mock response
    return NextResponse.json({
      success: true,
      message: 'Perfil actualizado exitosamente',
      profile: {
        nombre,
        apellido,
        ciudad,
      },
    }, { status: 200 });

  } catch (error) {
    console.error('Profile update error:', error);
    return NextResponse.json(
      { error: 'Error al actualizar perfil' },
      { status: 500 }
    );
  }
}
