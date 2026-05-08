'use client';

export default function StatsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Tus Estadísticas</h1>

      {/* Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Simulacros', value: '12', icon: '📋' },
          { label: 'Promedio', value: '76%', icon: '📊' },
          { label: 'Mejor Score', value: '92%', icon: '🏆' },
          { label: 'Estudiando', value: '45 días', icon: '📅' },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-lg p-4 sm:p-6">
            <p className="text-2xl sm:text-3xl mb-2">{stat.icon}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
            <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mt-2">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Performance by Module */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Desempeño por Módulo</h2>
        <div className="space-y-6">
          {[
            { module: 'CNV y regulación', correct: 45, total: 50, percentage: 90 },
            { module: 'Renta fija', correct: 38, total: 50, percentage: 76 },
            { module: 'Renta variable', correct: 32, total: 50, percentage: 64 },
            { module: 'Fondos', correct: 28, total: 50, percentage: 56 },
            { module: 'Prevención de lavado', correct: 25, total: 50, percentage: 50 },
          ].map((mod, i) => (
            <div key={i}>
              <div className="flex justify-between items-end mb-2">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{mod.module}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {mod.correct}/{mod.total} correctas
                  </p>
                </div>
                <span className="text-2xl font-bold text-blue-600">{mod.percentage}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full"
                  style={{ width: `${mod.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Activity Heatmap */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Actividad (Últimas 12 semanas)</h2>
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: 84 }).map((_, i) => (
            <div
              key={i}
              className={`w-4 h-4 rounded-sm ${
                Math.random() > 0.6
                  ? 'bg-blue-500'
                  : Math.random() > 0.3
                    ? 'bg-blue-300'
                    : 'bg-gray-200 dark:bg-gray-700'
              }`}
              title="Día de actividad"
            />
          ))}
        </div>
        <p className="text-xs text-gray-600 dark:text-gray-400 mt-4">
          Más color = más actividad ese día
        </p>
      </div>
    </div>
  );
}
