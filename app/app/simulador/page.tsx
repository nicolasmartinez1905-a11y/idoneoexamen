'use client';

import { useState } from 'react';

export default function SimuladorPage() {
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);

  // Mock questions
  const questions = [
    {
      id: 1,
      pregunta: '¿Cuál de las siguientes operaciones requiere autorización previa de la CNV?',
      opciones: [
        'Compra de letras del Tesoro en mercado secundario',
        'Oferta pública de obligaciones negociables',
        'Operación bilateral en MAE entre dos agentes',
        'Suscripción de cuotapartes de un fondo abierto',
      ],
      correcta: 1,
    },
    {
      id: 2,
      pregunta: '¿Cuál es la función principal de la Comisión Nacional de Valores en Argentina?',
      opciones: [
        'Emitir moneda y controlar la inflación',
        'Regular y supervisar el mercado de valores y capitales',
        'Administrar el presupuesto nacional',
        'Controlar el banco central',
      ],
      correcta: 1,
    },
  ];

  if (!started) {
    return (
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Simulador de Examen</h1>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-8 space-y-6">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Características:</h2>
            <ul className="space-y-2">
              {[
                '50 preguntas de opción múltiple',
                'Tiempo límite: 90 minutos',
                'Calificación automática',
                'Análisis detallado por tema',
                'Puedes revisar tus respuestas',
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                  <span className="text-green-500">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <p className="text-sm text-blue-900 dark:text-blue-300">
              <strong>Tip:</strong> Asegúrate de estar en un lugar tranquilo sin distracciones. El simulacro no se puede pausar.
            </p>
          </div>

          <button
            onClick={() => setStarted(true)}
            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-lg"
          >
            Comenzar Simulacro
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
            Pregunta {currentQuestion + 1} de {questions.length}
          </span>
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
            Tiempo: 90:00
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 sm:p-8 space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
          {question.pregunta}
        </h2>

        {/* Options */}
        <div className="space-y-3">
          {question.opciones.map((opcion, i) => (
            <button
              key={i}
              onClick={() => {
                const newAnswers = [...selectedAnswers];
                newAnswers[currentQuestion] = i;
                setSelectedAnswers(newAnswers);
              }}
              className={`w-full p-4 text-left rounded-lg border-2 transition ${
                selectedAnswers[currentQuestion] === i
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedAnswers[currentQuestion] === i
                      ? 'border-blue-600 bg-blue-600'
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                >
                  {selectedAnswers[currentQuestion] === i && (
                    <span className="text-white text-sm">✓</span>
                  )}
                </div>
                <span className="font-medium text-gray-900 dark:text-white">{opcion}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
            disabled={currentQuestion === 0}
            className="flex-1 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 transition font-medium"
          >
            ← Anterior
          </button>

          {currentQuestion === questions.length - 1 ? (
            <button
              onClick={() => alert('Simulacro completado!')}
              className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
            >
              Finalizar Simulacro ✓
            </button>
          ) : (
            <button
              onClick={() => setCurrentQuestion(currentQuestion + 1)}
              className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Siguiente →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
