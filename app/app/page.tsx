'use client';

import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
          ¡Bienvenido, Juan! 👋
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Continúa tu preparación para los exámenes de certificación
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'XP Total', value: '2,450', icon: '⭐' },
          { label: 'Racha Actual', value: '7 días', icon: '🔥' },
          { label: 'Aciertos', value: '156/200', icon: '✅' },
          { label: 'Progreso General', value: '62%', icon: '📊' },
        ].map((kpi, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-lg p-4 sm:p-6">
            <p className="text-3xl sm:text-4xl mb-2">{kpi.icon}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">{kpi.label}</p>
            <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mt-2">
              {kpi.value}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href="/app/simulador"
          className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-8 text-white hover:shadow-lg transition transform hover:scale-105"
        >
          <p className="text-4xl mb-3">🎯</p>
          <h3 className="text-2xl font-bold mb-2">Simulador</h3>
          <p className="opacity-90">Realiza un examen completo de 50 preguntas</p>
        </Link>

        <Link
          href="/app/flashcards"
          className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-8 text-white hover:shadow-lg transition transform hover:scale-105"
        >
          <p className="text-4xl mb-3">🎓</p>
          <h3 className="text-2xl font-bold mb-2">Flashcards</h3>
          <p className="opacity-90">Repasa conceptos con tarjetas interactivas</p>
        </Link>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Actividad Reciente</h2>
        <div className="space-y-3">
          {[
            { type: 'Simulacro', desc: 'Completaste un simulacro - 78% correcto', time: 'Hace 2 horas' },
            { type: 'Flashcard', desc: 'Repasaste 15 tarjetas - CNV y regulación', time: 'Ayer' },
            { type: 'Simulacro', desc: 'Completaste un simulacro - 82% correcto', time: 'Hace 2 días' },
          ].map((activity, i) => (
            <div key={i} className="flex items-start gap-4 pb-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
              <span className="text-2xl">📝</span>
              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-white">{activity.type}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{activity.desc}</p>
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-500 whitespace-nowrap">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Learning Path */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Tu Progreso por Módulo</h2>
        <div className="space-y-4">
          {[
            { name: 'CNV y regulación', progress: 75 },
            { name: 'Renta fija', progress: 60 },
            { name: 'Renta variable', progress: 45 },
            { name: 'Fondos', progress: 30 },
            { name: 'Prevención de lavado', progress: 20 },
          ].map((module, i) => (
            <div key={i}>
              <div className="flex justify-between items-center mb-2">
                <p className="font-medium text-gray-900 dark:text-white">{module.name}</p>
                <span className="text-sm text-gray-600 dark:text-gray-400">{module.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all"
                  style={{ width: `${module.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
