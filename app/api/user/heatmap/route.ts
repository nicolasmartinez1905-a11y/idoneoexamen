import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    const weeks = req.nextUrl.searchParams.get('weeks') || '12';
    const weeksNum = parseInt(weeks);

    // TODO: Obtener user_id desde JWT en headers
    // const { data: { user } } = await supabase.auth.getUser()

    // TODO: Fetch de public.activity_log para las últimas N semanas
    // const startDate = new Date();
    // startDate.setDate(startDate.getDate() - (weeksNum * 7));
    //
    // const { data: activity, error } = await supabase
    //   .from('activity_log')
    //   .select('fecha, actividad')
    //   .eq('user_id', user.id)
    //   .gte('fecha', startDate.toISOString().split('T')[0])

    // Mock data: Generar heatmap para 84 días (12 semanas)
    const days = weeksNum * 7;
    const heatmapData = Array.from({ length: days }).map((_, i) => ({
      day: i,
      intensity: Math.random() > 0.6 ? Math.random() * 3 : 0, // 0, 1, 2, o 3
    }));

    // Transformar a grid: 7 columnas (días de la semana) × N filas (semanas)
    const grid = [];
    for (let week = 0; week < weeksNum; week++) {
      const weekRow = heatmapData.slice(week * 7, (week + 1) * 7);
      grid.push(weekRow);
    }

    return NextResponse.json({
      success: true,
      weeks: weeksNum,
      totalDays: days,
      heatmap: grid,
      summary: {
        totalActiveDays: heatmapData.filter((d) => d.intensity > 0).length,
        currentStreak: 7, // TODO: Calcular desde DB
        longestStreak: 12, // TODO: Calcular desde DB
      },
    }, { status: 200 });

  } catch (error) {
    console.error('Heatmap fetch error:', error);
    return NextResponse.json(
      { error: 'Error al obtener heatmap de actividad' },
      { status: 500 }
    );
  }
}
