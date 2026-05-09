'use client';

import { useEffect, useState } from 'react';

interface ModuleAnalysis {
  module_id: number;
  porcentaje_acierto: number;
  puntuacion_fortaleza: number;
  puntuacion_debilidad: number;
  modules?: {
    nombre: string;
    descripcion: string;
  };
}

interface AnalysisData {
  resumen: {
    porcentajeGlobal: number;
    preguntasCorrectas: number;
    totalPreguntas: number;
    modulosEstudiados: number;
  };
  puntosDebiles: ModuleAnalysis[];
  puntosFuertes: ModuleAnalysis[];
}

export default function AnalysisPanel() {
  const [analysis, setAnalysis] = useState<AnalysisData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalysis();
  }, []);

  const fetchAnalysis = async () => {
    try {
      const token = localStorage.getItem('sb-token');
      const response = await fetch('/api/user/analysis', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setAnalysis(data);
      }
    } catch (error) {
      console.error('Error fetching analysis:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-4">Cargando análisis...</div>;
  if (!analysis) return <div className="p-4">Error al cargar análisis</div>;

  return (
    <div className="space-y-6 p-6">
      {/* Resumen General */}
      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-6 border border-blue-200">
        <h2 className="text-2xl font-bold mb-4 text-ink-900">Tu Desempeño General</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <div className="text-4xl font-bold text-brand-600">
              {analysis.resumen.porcentajeGlobal}%
            </div>
            <p className="text-sm text-ink-600 mt-1">Acierto General</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-green-600">
              {analysis.resumen.preguntasCorrectas}
            </div>
            <p className="text-sm text-ink-600 mt-1">Correctas</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-ink-600">
              {analysis.resumen.totalPreguntas}
            </div>
            <p className="text-sm text-ink-600 mt-1">Totales</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-purple-600">
              {analysis.resumen.modulosEstudiados}
            </div>
            <p className="text-sm text-ink-600 mt-1">Módulos</p>
          </div>
        </div>
      </div>

      {/* Puntos Débiles */}
      {analysis.puntosDebiles.length > 0 && (
        <div className="bg-red-50 rounded-lg p-6 border border-red-200">
          <h3 className="text-xl font-bold mb-4 text-red-900 flex items-center gap-2">
            🎯 Áreas para Mejorar
          </h3>
          <div className="space-y-3">
            {analysis.puntosDebiles.map((modulo) => (
              <div key={modulo.module_id} className="bg-white p-4 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-semibold text-ink-900">
                      {modulo.modules?.nombre || `Módulo ${modulo.module_id}`}
                    </h4>
                    <p className="text-sm text-ink-600">
                      {modulo.modules?.descripcion}
                    </p>
                  </div>
                  <span className="text-2xl font-bold text-red-600">
                    {modulo.porcentaje_acierto}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-red-500 h-2 rounded-full"
                    style={{ width: `${modulo.porcentaje_acierto}%` }}
                  />
                </div>
                <p className="text-xs text-red-600 mt-2 font-semibold">
                  ⚠️ Necesita práctica adicional - Recomendamos estudiar este tema
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Puntos Fuertes */}
      {analysis.puntosFuertes.length > 0 && (
        <div className="bg-green-50 rounded-lg p-6 border border-green-200">
          <h3 className="text-xl font-bold mb-4 text-green-900 flex items-center gap-2">
            ⭐ Tus Fortalezas
          </h3>
          <div className="space-y-3">
            {analysis.puntosFuertes.map((modulo) => (
              <div key={modulo.module_id} className="bg-white p-4 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-semibold text-ink-900">
                      {modulo.modules?.nombre || `Módulo ${modulo.module_id}`}
                    </h4>
                    <p className="text-sm text-ink-600">
                      {modulo.modules?.descripcion}
                    </p>
                  </div>
                  <span className="text-2xl font-bold text-green-600">
                    {modulo.porcentaje_acierto}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${modulo.porcentaje_acierto}%` }}
                  />
                </div>
                <p className="text-xs text-green-600 mt-2 font-semibold">
                  ✅ Dominas bien este tema - ¡Sigue así!
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Botón para ver recomendaciones */}
      <button
        onClick={() => {
          // Navegar a recomendaciones o expandir sección
          window.location.href = '/app/recomendaciones';
        }}
        className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-6 rounded-lg transition"
      >
        Ver Recomendaciones Personalizadas →
      </button>
    </div>
  );
}
