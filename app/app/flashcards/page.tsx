'use client';

import { useState } from 'react';

export default function FlashcardsPage() {
  const [flipped, setFlipped] = useState(false);
  const [currentCard, setCurrentCard] = useState(0);

  const cards = [
    {
      pregunta: '¿Qué es la CNV?',
      respuesta: 'Comisión Nacional de Valores - Ente regulador del mercado de capitales argentino',
    },
    {
      pregunta: '¿Cuál es la diferencia entre renta fija y renta variable?',
      respuesta: 'Renta fija: rendimiento predefinido (bonos). Renta variable: rendimiento depende del desempeño (acciones)',
    },
    {
      pregunta: '¿Qué es un fondo mutualista?',
      respuesta: 'Vehículo de inversión colectivo donde múltiples inversores aportan capital para invertirlo en valores',
    },
  ];

  const card = cards[currentCard];

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Flashcards</h1>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto">
        {['CNV y regulación', 'Renta fija', 'Renta variable', 'Fondos', 'Prevención'].map((tab, i) => (
          <button
            key={i}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition ${
              i === 0
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Card */}
      <div
        onClick={() => setFlipped(!flipped)}
        className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl h-64 sm:h-80 flex items-center justify-center cursor-pointer hover:shadow-xl transition transform hover:scale-105 perspective"
      >
        <div className="text-center px-8">
          <p className="text-sm text-blue-100 mb-4">{flipped ? 'RESPUESTA' : 'PREGUNTA'}</p>
          <p className="text-2xl sm:text-3xl font-bold text-white">
            {flipped ? card.respuesta : card.pregunta}
          </p>
          <p className="text-sm text-blue-100 mt-8">Haz clic para voltear</p>
        </div>
      </div>

      {/* Progress */}
      <div className="mt-6 text-center">
        <p className="text-gray-600 dark:text-gray-400">
          Tarjeta {currentCard + 1} de {cards.length}
        </p>
        <div className="mt-2 flex gap-2 justify-center">
          {cards.map((_, i) => (
            <div
              key={i}
              className={`h-2 w-2 rounded-full ${
                i === currentCard ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-3 gap-4 mt-8">
        <button
          onClick={() => setCurrentCard(Math.max(0, currentCard - 1))}
          disabled={currentCard === 0}
          className="py-3 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 transition"
        >
          ← Atrás
        </button>

        <div className="flex gap-2 justify-center">
          {['Difícil', 'Normal', 'Fácil'].map((difficulty, i) => (
            <button
              key={i}
              className="px-3 py-2 rounded-lg text-sm font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            >
              {difficulty}
            </button>
          ))}
        </div>

        <button
          onClick={() => setCurrentCard(Math.min(cards.length - 1, currentCard + 1))}
          disabled={currentCard === cards.length - 1}
          className="py-3 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 transition"
        >
          Adelante →
        </button>
      </div>
    </div>
  );
}
