import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    const limit = req.nextUrl.searchParams.get('limit') || '10';
    const period = req.nextUrl.searchParams.get('period') || 'all'; // 'week', 'month', 'all'
    const limitNum = Math.min(parseInt(limit), 100);

    // TODO: Determinar rango de fechas según periodo
    // let startDate = null;
    // if (period === 'week') {
    //   startDate = new Date();
    //   startDate.setDate(startDate.getDate() - 7);
    // } else if (period === 'month') {
    //   startDate = new Date();
    //   startDate.setMonth(startDate.getMonth() - 1);
    // }

    // TODO: Fetch de public.user_profiles ordenado por xp_total
    // let query = supabase
    //   .from('user_profiles')
    //   .select('nombre, apellido, xp_total, racha_actual, racha_record, simulacros_completados');
    //
    // if (startDate) {
    //   query = query.gte('updated_at', startDate);
    // }
    //
    // const { data: users, error } = await query
    //   .order('xp_total', { ascending: false })
    //   .limit(limitNum)

    // Mock ranking
    const mockRanking = [
      { nombre: 'Juan García', apellido: 'García', xp_total: 5240, racha_actual: 12, racha_record: 12, simulacros_completados: 15 },
      { nombre: 'María', apellido: 'López', xp_total: 4890, racha_actual: 8, racha_record: 10, simulacros_completados: 14 },
      { nombre: 'Carlos', apellido: 'Rodriguez', xp_total: 4560, racha_actual: 15, racha_record: 15, simulacros_completados: 12 },
      { nombre: 'Ana', apellido: 'Martínez', xp_total: 4120, racha_actual: 5, racha_record: 9, simulacros_completados: 11 },
      { nombre: 'Pedro', apellido: 'Sánchez', xp_total: 3980, racha_actual: 10, racha_record: 14, simulacros_completados: 10 },
      { nombre: 'Sofia', apellido: 'Torres', xp_total: 3650, racha_actual: 7, racha_record: 11, simulacros_completados: 9 },
      { nombre: 'Miguel', apellido: 'Fernández', xp_total: 3420, racha_actual: 3, racha_record: 8, simulacros_completados: 8 },
      { nombre: 'Laura', apellido: 'Díaz', xp_total: 3150, racha_actual: 6, racha_record: 13, simulacros_completados: 7 },
      { nombre: 'Diego', apellido: 'Ruiz', xp_total: 2890, racha_actual: 2, racha_record: 5, simulacros_completados: 6 },
      { nombre: 'Emma', apellido: 'González', xp_total: 2640, racha_actual: 4, racha_record: 7, simulacros_completados: 5 },
    ].slice(0, limitNum);

    // Agregar posición
    const ranking = mockRanking.map((user, i) => ({
      ...user,
      posicion: i + 1,
    }));

    return NextResponse.json({
      success: true,
      period,
      limit: limitNum,
      ranking,
    }, { status: 200 });

  } catch (error) {
    console.error('Ranking fetch error:', error);
    return NextResponse.json(
      { error: 'Error al obtener ranking' },
      { status: 500 }
    );
  }
}
