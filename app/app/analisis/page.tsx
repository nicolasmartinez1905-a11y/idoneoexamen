'use client';

import { useEffect, useState } from 'react';
import AnalysisPanel from '@/components/AnalysisPanel';

interface Recommendation {
  module_id: number;
  tipo: string;
  motivo: string;
  prioridad: number;
  preguntas_recomendadas: number[];
}

export default function AnalysisPage() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loadingRec, setLoadingRec] = useState(true);

  useEffect(() => {
    fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    try {
      const token = localStorage.getItem('sb-token');
      const response = await fetch('/api/user/recommendations', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setRecommendations(data.recomendaciones);
      }
    } catch (error) {
      console.error('Error fetching recommendations:', error);
    } finally {
      setLoadingRec(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white border-b border-gray-200 px-6 py-8">
          <h1 className="text-4xl font-bold text-ink-900 mb-2">
            📊 Análisis Inteligente
          </h1>
          <p className="text-ink-600">
            Detecta tus puntos débiles y fuertes. Recibe recomendaciones personalizadas.
          </p>
        </div>

        <AnalysisPanel />

        {/* Recomendaciones */}
        <div className="p-6">
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <h2 className="text-2xl font-bold mb-6 text-ink-900">
              💡 Recomendaciones Personalizadas
            </h2>

            {loadingRec ? (
              <p className="text-center text-ink-600">Generando recomendaciones...</p>
            ) : recommendations.length === 0 ? (
              <p className="text-center text-ink-600">
                No hay recomendaciones. ¡Sigue practicando!
              </p>
            ) : (
              <div className="space-y-4">
                {recommendations
                  .sort((a, b) => b.prioridad - a.prioridad)
                  .map((rec, idx) => {
                    const colorMap = {
                      'repaso_urgente': 'bg-red-50 border-red-200',
                      'practica_adicional': 'bg-yellow-50 border-yellow-200',
                      'profundizar': 'bg-blue-50 border-blue-200'
                    };

                    const iconMap = {
                      'repaso_urgente': '⚠️',
                      'practica_adicional': '📝',
                      'profundizar': '🚀'
                    };

                    const className = colorMap[rec.tipo as keyof typeof colorMap] || 'bg-gray-50 border-gray-200';
                    const icon = iconMap[rec.tipo as keyof typeof iconMap] || '📌';

                    return (
                      <div
                        key={idx}
                        className={`p-4 rounded-lg border ${className} cursor-pointer hover:shadow-md transition`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-2xl">{icon}</span>
                              <h3 className="font-bold text-ink-900">
                                {rec.tipo === 'repaso_urgente'
                                  ? 'Repaso Urgente'
                                  : rec.tipo === 'practica_adicional'
                                  ? 'Práctica Adicional'
                                  : 'Profundizar'}
                              </h3>
                              <span className={`text-xs font-bold px-2 py-1 rounded ${
                                rec.prioridad >= 8 ? 'bg-red-200 text-red-900' :
                                rec.prioridad >= 5 ? 'bg-yellow-200 text-yellow-900' :
                                'bg-green-200 text-green-900'
                              }`}>
                                Prioridad: {rec.prioridad}/10
                              </span>
                            </div>
                            <p className="text-ink-700">{rec.motivo}</p>
                          </div>
                        </div>
                        {rec.preguntas_recomendadas && (
                          <div className="text-sm text-ink-600 mt-3">
                            📚 {rec.preguntas_recomendadas.length} preguntas recomendadas
                          </div>
                        )}
                        <button
                          className="mt-3 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold py-2 px-4 rounded transition"
                          onClick={() => {
                            // Navegar a práctica con estas preguntas
                            window.location.href = `/app/simulador`;
                          }}
                        >
                          Empezar a Practicar →
                        </button>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
