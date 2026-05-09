const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const TF_QUESTIONS = {
  1: [ // Marco normativo
    {
      pregunta: "La Comisión Nacional de Valores (CNV) es el organismo regulador del mercado de valores en Argentina.",
      es_verdadero: true,
      explicacion: "Verdadero. La CNV es el ente regulador y supervisor del mercado de valores argentino.",
      dificultad: "facil"
    },
    {
      pregunta: "Cualquier persona puede ofertar públicamente acciones sin autorización de la CNV.",
      es_verdadero: false,
      explicacion: "Falso. Las ofertas públicas requieren autorización previa de la CNV.",
      dificultad: "media"
    },
    {
      pregunta: "La Ley 26.831 es la ley fundamental que regula el mercado de valores en Argentina.",
      es_verdadero: true,
      explicacion: "Verdadero. Esta es la Ley de Mercado de Valores que establece el marco regulatorio.",
      dificultad: "facil"
    }
  ],
  2: [ // Prevención de lavado
    {
      pregunta: "El Know Your Customer (KYC) es un proceso opcional de identificación de clientes.",
      es_verdadero: false,
      explicacion: "Falso. KYC es obligatorio para todas las instituciones financieras.",
      dificultad: "media"
    },
    {
      pregunta: "Los Reportes de Operaciones Sospechosas (ROS) deben ser enviados a la UIF (Unidad de Información Financiera).",
      es_verdadero: true,
      explicacion: "Verdadero. Las instituciones tienen obligación legal de reportar operaciones sospechosas.",
      dificultad: "media"
    },
    {
      pregunta: "Las tres fases del lavado de dinero son: depósito, retiro e inversión.",
      es_verdadero: false,
      explicacion: "Falso. Las fases son: colocación, estratificación e integración.",
      dificultad: "dificil"
    }
  ],
  3: [ // Gobierno corporativo
    {
      pregunta: "El Directorio es responsable de la administración general de una empresa.",
      es_verdadero: true,
      explicacion: "Verdadero. El Directorio representa y administra la sociedad.",
      dificultad: "facil"
    },
    {
      pregunta: "El Disclosure (divulgación de información) es facultativo en el mercado de valores.",
      es_verdadero: false,
      explicacion: "Falso. La divulgación de información material es obligatoria.",
      dificultad: "media"
    },
    {
      pregunta: "Los stakeholders incluyen solo a los accionistas mayoritarios.",
      es_verdadero: false,
      explicacion: "Falso. Los stakeholders incluyen a accionistas, empleados, acreedores, clientes y comunidad.",
      dificultad: "media"
    }
  ],
  4: [ // Análisis y NIIF
    {
      pregunta: "Las NIIF son Normas Internacionales de Información Financiera.",
      es_verdadero: true,
      explicacion: "Verdadero. Las NIIF establecen estándares para la presentación de estados financieros.",
      dificultad: "facil"
    },
    {
      pregunta: "El análisis fundamental se enfoca en patrones de precios históricos.",
      es_verdadero: false,
      explicacion: "Falso. El análisis fundamental evalúa el valor intrínseco de una empresa.",
      dificultad: "media"
    },
    {
      pregunta: "Una razón Deuda/Patrimonio elevada indica mayor riesgo financiero.",
      es_verdadero: true,
      explicacion: "Verdadero. Una ratio D/P elevada significa más apalancamiento y mayor riesgo.",
      dificultad: "media"
    }
  ],
  5: [ // Agentes y derivados
    {
      pregunta: "Un Agente de Bolsa puede negociar valores solo para sí mismo sin actuar como intermediario.",
      es_verdadero: false,
      explicacion: "Falso. El agente de bolsa es un intermediario autorizado para ejecutar operaciones por terceros.",
      dificultad: "media"
    },
    {
      pregunta: "Los derivados financieros tienen valor que depende de un activo subyacente.",
      es_verdadero: true,
      explicacion: "Verdadero. El valor de los derivados se deriva del movimiento de activos subyacentes.",
      dificultad: "media"
    },
    {
      pregunta: "Una opción de compra (Call) es la obligación de comprar a un precio fijo.",
      es_verdadero: false,
      explicacion: "Falso. Una Call es el derecho (no obligación) de comprar a un precio predeterminado.",
      dificultad: "dificil"
    }
  ],
  6: [ // Fondos
    {
      pregunta: "Un Fondo Común de Inversión es administrado profesionalmente con dinero de varios inversores.",
      es_verdadero: true,
      explicacion: "Verdadero. Los FCI son instrumentos de inversión colectiva administrados profesionalmente.",
      dificultad: "facil"
    },
    {
      pregunta: "El NAV es el valor nominal garantizado de las cuotas de un fondo.",
      es_verdadero: false,
      explicacion: "Falso. El NAV es el valor neto por cuota, calculado diariamente y puede variar.",
      dificultad: "media"
    },
    {
      pregunta: "Los fondos de renta variable tienen menor riesgo que los de renta fija.",
      es_verdadero: false,
      explicacion: "Falso. Los fondos de renta variable tienen mayor volatilidad y riesgo.",
      dificultad: "media"
    }
  ]
};

async function insertTFQuestions() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    console.error('❌ Error: Credenciales de Supabase no encontradas');
    process.exit(1);
  }

  const client = createClient(url, key);
  let total = 0;

  try {
    for (const [moduleId, questions] of Object.entries(TF_QUESTIONS)) {
      for (const q of questions) {
        const opciones = [
          { texto: "Verdadero", correcta: q.es_verdadero },
          { texto: "Falso", correcta: !q.es_verdadero }
        ];

        const data = {
          module_id: parseInt(moduleId),
          pregunta: q.pregunta,
          opciones: JSON.stringify(opciones),
          respuesta_correcta: q.es_verdadero ? 0 : 1,
          explicacion: q.explicacion,
          dificultad: q.dificultad || 'media'
        };

        const { error } = await client.from('questions').insert(data);
        if (error) {
          console.error(`❌ Error: ${error.message}`);
        } else {
          total++;
          process.stdout.write(`\r✓ ${total} preguntas V/F insertadas...`);
        }
      }
    }

    console.log(`\n\n✅ Se insertaron ${total} preguntas de Verdadero/Falso`);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

insertTFQuestions();
