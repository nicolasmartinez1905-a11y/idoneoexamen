'use client';

export default function RankingPage() {
  const rankings = [
    { posicion: 1, nombre: 'Juan García', xp: 5240, racha: 12, badge: '👑' },
    { posicion: 2, nombre: 'María López', xp: 4890, racha: 8, badge: '🥈' },
    { posicion: 3, nombre: 'Carlos Rodriguez', xp: 4560, racha: 15, badge: '🥉' },
    { posicion: 4, nombre: 'Ana Martínez', xp: 4120, racha: 5, badge: '4️⃣' },
    { posicion: 5, nombre: 'Pedro Sánchez', xp: 3980, racha: 10, badge: '5️⃣' },
    { posicion: 6, nombre: 'Sofia Torres', xp: 3650, racha: 7, badge: '6️⃣' },
    { posicion: 7, nombre: 'Miguel Fernández', xp: 3420, racha: 3, badge: '7️⃣' },
    { posicion: 8, nombre: 'Laura Díaz', xp: 3150, racha: 6, badge: '8️⃣' },
    { posicion: 9, nombre: 'Diego Ruiz', xp: 2890, racha: 2, badge: '9️⃣' },
    { posicion: 10, nombre: 'Emma González', xp: 2640, racha: 4, badge: '🔟' },
  ];

  const userRank = {
    posicion: 7,
    nombre: 'Tu Posición',
    xp: 3420,
    racha: 3,
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Ranking Global</h1>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto">
        {['Esta semana', 'Este mes', 'Todo el tiempo'].map((tab, i) => (
          <button
            key={i}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition ${
              i === 2
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Your Position Card */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90">Tu Posición Actual</p>
            <p className="text-4xl font-bold mt-1">#{userRank.posicion}</p>
          </div>
          <div className="text-center">
            <p className="text-3xl mb-2">⭐</p>
            <p className="text-lg font-bold">{userRank.xp} XP</p>
            <p className="text-sm opacity-90 mt-1">🔥 {userRank.racha} días</p>
          </div>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden">
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {rankings.map((user, index) => (
            <div
              key={index}
              className={`p-4 sm:p-6 flex items-center gap-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition ${
                user.posicion === userRank.posicion ? 'bg-blue-50 dark:bg-blue-900/20' : ''
              }`}
            >
              {/* Position Badge */}
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
                  {user.badge}
                </div>
              </div>

              {/* User Info */}
              <div className="flex-1 min-w-0">
                <p className="font-bold text-gray-900 dark:text-white truncate">{user.nombre}</p>
                <div className="flex gap-4 mt-1 text-sm text-gray-600 dark:text-gray-400">
                  <span>⭐ {user.xp} XP</span>
                  <span>🔥 {user.racha} días</span>
                </div>
              </div>

              {/* Position */}
              <div className="flex-shrink-0 text-right">
                <p className="text-2xl font-bold text-blue-600">#{user.posicion}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
          <p className="text-3xl mb-2">👑</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Ganador Semanal</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white mt-2">Juan García</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
          <p className="text-3xl mb-2">🔥</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Mayor Racha</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white mt-2">Carlos (15 días)</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center">
          <p className="text-3xl mb-2">📈</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Usuarios Activos</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white mt-2">1,234</p>
        </div>
      </div>
    </div>
  );
}
