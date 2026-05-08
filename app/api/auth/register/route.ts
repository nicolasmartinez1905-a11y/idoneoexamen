import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { email, password, nombre, apellido, ciudad, plan } = await req.json();

    // Validación básica
    if (!email || !password || !nombre || !apellido) {
      return NextResponse.json(
        { error: 'Campos requeridos: email, password, nombre, apellido' },
        { status: 400 }
      );
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Email inválido' },
        { status: 400 }
      );
    }

    // Validar contraseña (mínimo 6 caracteres)
    if (password.length < 6) {
      return NextResponse.json(
        { error: 'La contraseña debe tener al menos 6 caracteres' },
        { status: 400 }
      );
    }

    // TODO: Integrar con Supabase Auth
    // const { data: authUser, error: authError } = await supabase.auth.admin.createUser({
    //   email,
    //   password,
    //   email_confirm: true,
    // })

    // TODO: Crear perfil en public.user_profiles
    // const { error: profileError } = await supabase
    //   .from('user_profiles')
    //   .insert({
    //     id: authUser.user.id,
    //     email,
    //     nombre,
    //     apellido,
    //     ciudad: ciudad || null,
    //     plan: plan || 'free',
    //   })

    // Mock response (para testing)
    return NextResponse.json({
      success: true,
      message: 'Usuario registrado exitosamente',
      user: {
        id: 'mock-user-id',
        email,
        nombre,
        apellido,
      },
      // TODO: Retornar JWT token cuando Supabase esté integrado
    }, { status: 201 });

  } catch (error) {
    console.error('Register error:', error);
    return NextResponse.json(
      { error: 'Error al registrar usuario' },
      { status: 500 }
    );
  }
}
