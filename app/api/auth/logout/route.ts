import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    // TODO: Integrar con Supabase Auth
    // const { error } = await supabase.auth.signOut()
    //
    // if (error) {
    //   return NextResponse.json(
    //     { error: error.message },
    //     { status: 400 }
    //   )
    // }

    const response = NextResponse.json({
      success: true,
      message: 'Sesión cerrada exitosamente',
    }, { status: 200 });

    // TODO: Limpiar cookies de sesión
    // response.cookies.set('supabase-auth-token', '', { maxAge: 0 })

    return response;

  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { error: 'Error al cerrar sesión' },
      { status: 500 }
    );
  }
}
