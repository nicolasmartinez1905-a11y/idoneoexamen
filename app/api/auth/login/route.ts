import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    // Validación básica
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email y contraseña requeridos' },
        { status: 400 }
      );
    }

    // TODO: Integrar con Supabase Auth
    // const { data, error } = await supabase.auth.signInWithPassword({
    //   email,
    //   password,
    // })
    //
    // if (error) {
    //   return NextResponse.json(
    //     { error: error.message },
    //     { status: 401 }
    //   )
    // }
    //
    // return NextResponse.json({
    //   success: true,
    //   session: data.session,
    //   user: data.user,
    // })

    // Mock response (para testing)
    return NextResponse.json({
      success: true,
      message: 'Login exitoso',
      session: {
        access_token: 'mock-jwt-token',
        refresh_token: 'mock-refresh-token',
        expires_in: 3600,
      },
      user: {
        id: 'mock-user-id',
        email,
      },
    }, { status: 200 });

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Error al iniciar sesión' },
      { status: 500 }
    );
  }
}
