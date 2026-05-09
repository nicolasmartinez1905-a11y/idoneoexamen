const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const QUESTIONS_DATA = {
  1: [
    {
      "pregunta": "¿Cuál es la función principal de la Comisión Nacional de Valores (CNV)?",
      "opciones": [
        { "letra": "A", "texto": "Emitir billetes y monedas" },
        { "letra": "B", "texto": "Supervisar y regular el mercado de valores" },
        { "letra": "C", "texto": "Administrar las pensiones" },
        { "letra": "D", "texto": "Controlar el comercio exterior" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "La CNV es el organismo regulador del mercado de valores en Argentina, encargado de supervisar a emisoras, agentes y operaciones.",
      "dificultad": "facil"
    },
    {
      "pregunta": "¿Qué es una Oferta Pública de Acciones (OPA)?",
      "opciones": [
        { "letra": "A", "texto": "Una oferta de depósitos bancarios" },
        { "letra": "B", "texto": "Una oferta pública de compra de acciones de una empresa" },
        { "letra": "C", "texto": "Una autorización para operar en bolsa" },
        { "letra": "D", "texto": "Un tipo de bono del gobierno" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "La OPA es un mecanismo regulado por la CNV para la compra de paquetes significativos de acciones que cotizan en bolsa.",
      "dificultad": "media"
    },
    {
      "pregunta": "¿Cuál es la ley que rige el mercado de valores en Argentina?",
      "opciones": [
        { "letra": "A", "texto": "Ley 26.190" },
        { "letra": "B", "texto": "Ley 26.831" },
        { "letra": "C", "texto": "Ley 27.043" },
        { "letra": "D", "texto": "Ley 23.928" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "La Ley 26.831 de Mercado de Valores es la norma fundamental que regula todas las operaciones del mercado de valores argentino.",
      "dificultad": "facil"
    },
    {
      "pregunta": "¿Qué son los 'insiders' en el contexto de la regulación de valores?",
      "opciones": [
        { "letra": "A", "texto": "Personas con información privilegiada de la empresa" },
        { "letra": "B", "texto": "Empleados de la bolsa de comercio" },
        { "letra": "C", "texto": "Inversores extranjeros" },
        { "letra": "D", "texto": "Corredores de bolsa" }
      ],
      "respuesta_correcta": 0,
      "explicacion": "Los insiders son personas que poseen información material no pública sobre una empresa, cuyo uso para operar está prohibido.",
      "dificultad": "media"
    },
    {
      "pregunta": "¿Cuál es el objetivo principal de la transparencia en el mercado de valores?",
      "opciones": [
        { "letra": "A", "texto": "Proteger a los inversores mediante divulgación de información" },
        { "letra": "B", "texto": "Aumentar los precios de las acciones" },
        { "letra": "C", "texto": "Reducir los impuestos" },
        { "letra": "D", "texto": "Controlar la inflación" }
      ],
      "respuesta_correcta": 0,
      "explicacion": "La transparencia permite que los inversores tomen decisiones informadas basadas en información completa y veraz.",
      "dificultad": "facil"
    }
  ],
  2: [
    {
      "pregunta": "¿Qué significa PLD en el contexto financiero?",
      "opciones": [
        { "letra": "A", "texto": "Política de Liquidez Dinámica" },
        { "letra": "B", "texto": "Prevención de Lavado de Dinero" },
        { "letra": "C", "texto": "Programa de Límites de Deuda" },
        { "letra": "D", "texto": "Procedimiento Legal de Depósitos" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "PLD (Prevención de Lavado de Dinero) es el conjunto de medidas para combatir el blanqueo de dinero y financiamiento del terrorismo.",
      "dificultad": "facil"
    },
    {
      "pregunta": "¿Cuáles son las tres fases del lavado de dinero?",
      "opciones": [
        { "letra": "A", "texto": "Depósito, Retiro, Inversión" },
        { "letra": "B", "texto": "Colocación, Estratificación, Integración" },
        { "letra": "C", "texto": "Origen, Transferencia, Destino" },
        { "letra": "D", "texto": "Ingreso, Proceso, Salida" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "Las tres fases son: colocación (entrada del dinero), estratificación (confusión de origen) e integración (reinversión aparentemente legítima).",
      "dificultad": "media"
    },
    {
      "pregunta": "¿Qué es Know Your Customer (KYC)?",
      "opciones": [
        { "letra": "A", "texto": "Un software de análisis financiero" },
        { "letra": "B", "texto": "El deber de identificar y verificar clientes" },
        { "letra": "C", "texto": "Un tipo de cuenta bancaria" },
        { "letra": "D", "texto": "Una estrategia de inversión" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "KYC es el proceso obligatorio de identificación, verificación y análisis de riesgo de los clientes.",
      "dificultad": "facil"
    },
    {
      "pregunta": "¿Quién es responsable de reportar operaciones sospechosas?",
      "opciones": [
        { "letra": "A", "texto": "Solo el banco central" },
        { "letra": "B", "texto": "Las entidades financieras y sus empleados" },
        { "letra": "C", "texto": "Solo el gobierno" },
        { "letra": "D", "texto": "Los inversores privados" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "Las instituciones financieras y sus empleados tienen la obligación legal de reportar transacciones sospechosas a la UIF.",
      "dificultad": "media"
    },
    {
      "pregunta": "¿Cuál es el monto a partir del cual debe reportarse una transacción en efectivo?",
      "opciones": [
        { "letra": "A", "texto": "$10.000" },
        { "letra": "B", "texto": "$50.000" },
        { "letra": "C", "texto": "$100.000 o equivalente en moneda extranjera" },
        { "letra": "D", "texto": "$500.000" }
      ],
      "respuesta_correcta": 2,
      "explicacion": "Las operaciones en efectivo iguales o superiores a $100.000 deben ser reportadas según regulaciones de PLD.",
      "dificultad": "media"
    }
  ],
  3: [
    {
      "pregunta": "¿Qué es el Gobierno Corporativo?",
      "opciones": [
        { "letra": "A", "texto": "El sistema de control del estado sobre empresas" },
        { "letra": "B", "texto": "El conjunto de normas que regulan la dirección y el control de una empresa" },
        { "letra": "C", "texto": "La estructura organizacional de la administración pública" },
        { "letra": "D", "texto": "Un tipo de impuesto corporativo" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "El gobierno corporativo establece las reglas y procesos para la toma de decisiones y control en las empresas.",
      "dificultad": "facil"
    },
    {
      "pregunta": "¿Cuál es la función principal de un Directorio?",
      "opciones": [
        { "letra": "A", "texto": "Ejecutar operaciones diarias" },
        { "letra": "B", "texto": "Representar y administrar la sociedad" },
        { "letra": "C", "texto": "Contratar empleados" },
        { "letra": "D", "texto": "Fijar precios de productos" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "El Directorio es responsable de la representación legal y administración general de la empresa.",
      "dificultad": "facil"
    },
    {
      "pregunta": "¿Qué son los stakeholders en una empresa?",
      "opciones": [
        { "letra": "A", "texto": "Solo los accionistas mayoritarios" },
        { "letra": "B", "texto": "Todos los grupos interesados en la empresa (accionistas, empleados, acreedores, clientes, etc.)" },
        { "letra": "C", "texto": "Los directores ejecutivos" },
        { "letra": "D", "texto": "Los reguladores del mercado" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "Los stakeholders incluyen a todos los que tienen interés en la empresa: accionistas, empleados, proveedores, clientes y comunidad.",
      "dificultad": "media"
    },
    {
      "pregunta": "¿Qué es Disclosure (Divulgación)?",
      "opciones": [
        { "letra": "A", "texto": "Un sistema de descuentos" },
        { "letra": "B", "texto": "La revelación oportuna de información material relevante" },
        { "letra": "C", "texto": "Un tipo de autorización" },
        { "letra": "D", "texto": "Un acuerdo entre competidores" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "El disclosure es la obligación de revelar información material que afecta el valor de los valores y decisiones de los inversores.",
      "dificultad": "media"
    },
    {
      "pregunta": "¿Cuál es el objetivo de los códigos de ética corporativa?",
      "opciones": [
        { "letra": "A", "texto": "Reducir salarios" },
        { "letra": "B", "texto": "Establecer principios y valores de conducta en la empresa" },
        { "letra": "C", "texto": "Eliminar competencia" },
        { "letra": "D", "texto": "Aumentar precios" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "Los códigos de ética establecen estándares de comportamiento ético y profesional para todos los empleados.",
      "dificultad": "facil"
    }
  ],
  4: [
    {
      "pregunta": "¿Qué son las NIIF?",
      "opciones": [
        { "letra": "A", "texto": "Normas Internacionales de Información Financiera" },
        { "letra": "B", "texto": "Normas Internas de Fondos Financieros" },
        { "letra": "C", "texto": "Nuevas Instituciones de Intermediación Financiera" },
        { "letra": "D", "texto": "Normas de Inversión en Fondos de Fondos" }
      ],
      "respuesta_correcta": 0,
      "explicacion": "Las NIIF son estándares internacionales que establecen cómo deben registrarse y presentarse los estados financieros.",
      "dificultad": "facil"
    },
    {
      "pregunta": "¿Cuál es el objetivo principal del análisis fundamental?",
      "opciones": [
        { "letra": "A", "texto": "Identificar patrones de precios pasados" },
        { "letra": "B", "texto": "Evaluar el valor intrínseco de una empresa" },
        { "letra": "C", "texto": "Predecir movimientos del mercado a corto plazo" },
        { "letra": "D", "texto": "Determinar estrategias de marketing" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "El análisis fundamental examina estados financieros, información económica y perspectivas para determinar el valor real de una empresa.",
      "dificultad": "media"
    },
    {
      "pregunta": "¿Qué indica una razón de Deuda/Patrimonio elevada?",
      "opciones": [
        { "letra": "A", "texto": "La empresa está en excelente situación financiera" },
        { "letra": "B", "texto": "La empresa tiene mucho apalancamiento y mayor riesgo" },
        { "letra": "C", "texto": "La empresa genera mucha ganancia" },
        { "letra": "D", "texto": "La empresa tiene liquidez excelente" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "Una razón D/P elevada significa que la empresa utiliza más deuda que capital propio, aumentando el riesgo financiero.",
      "dificultad": "media"
    },
    {
      "pregunta": "¿Qué es Renta Fija?",
      "opciones": [
        { "letra": "A", "texto": "Acciones que no varían de precio" },
        { "letra": "B", "texto": "Instrumentos que pagan intereses periódicos predeterminados" },
        { "letra": "C", "texto": "Derivados con vencimiento fijo" },
        { "letra": "D", "texto": "Inversiones garantizadas por el gobierno" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "La renta fija incluye bonos, obligaciones y otros valores que generan flujos de caja predeterminados.",
      "dificultad": "facil"
    },
    {
      "pregunta": "¿Cuál es la característica principal de la Renta Variable?",
      "opciones": [
        { "letra": "A", "texto": "Retornos garantizados" },
        { "letra": "B", "texto": "Pagos fijos de intereses" },
        { "letra": "C", "texto": "Los retornos dependen del desempeño de la empresa" },
        { "letra": "D", "texto": "Vencimiento fijo establecido" }
      ],
      "respuesta_correcta": 2,
      "explicacion": "En renta variable, los retornos (ganancias o pérdidas) dependen de cambios en el precio y dividendos, principalmente acciones.",
      "dificultad": "facil"
    }
  ],
  5: [
    {
      "pregunta": "¿Qué es un Agente de Bolsa?",
      "opciones": [
        { "letra": "A", "texto": "Una persona que negocia para sí misma" },
        { "letra": "B", "texto": "Un intermediario autorizado para ejecutar operaciones en bolsa por cuenta de terceros" },
        { "letra": "C", "texto": "Un empleado del banco central" },
        { "letra": "D", "texto": "Un regulador de mercado" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "El agente de bolsa es un intermediario autorizado por la CNV que ejecuta operaciones de compra y venta de valores.",
      "dificultad": "facil"
    },
    {
      "pregunta": "¿Qué es un derivado financiero?",
      "opciones": [
        { "letra": "A", "texto": "Un tipo de acción" },
        { "letra": "B", "texto": "Un instrumento cuyo valor depende de otro activo subyacente" },
        { "letra": "C", "texto": "Un bono del gobierno" },
        { "letra": "D", "texto": "Un depósito bancario" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "Los derivados (futuros, opciones, swaps) son contratos cuyo valor se deriva del movimiento de un activo subyacente.",
      "dificultad": "media"
    },
    {
      "pregunta": "¿Qué es una opción de compra (Call)?",
      "opciones": [
        { "letra": "A", "texto": "El derecho de vender a un precio fijo" },
        { "letra": "B", "texto": "El derecho de comprar a un precio fijo en el futuro" },
        { "letra": "C", "texto": "La obligación de vender" },
        { "letra": "D", "texto": "Un tipo de depósito" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "Una call option es el derecho (no obligación) de comprar un activo a un precio predeterminado antes de una fecha específica.",
      "dificultad": "media"
    },
    {
      "pregunta": "¿Cuál es el objetivo principal de los futuros?",
      "opciones": [
        { "letra": "A", "texto": "Especular sobre precios futuros" },
        { "letra": "B", "texto": "Cobertura y especulación de riesgos" },
        { "letra": "C", "texto": "Ahorrar dinero" },
        { "letra": "D", "texto": "Evitar impuestos" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "Los futuros permiten tanto hedging (cobertura de riesgos) como especulación sobre movimientos de precios.",
      "dificultad": "media"
    },
    {
      "pregunta": "¿Qué es el apalancamiento en operaciones de bolsa?",
      "opciones": [
        { "letra": "A", "texto": "Usar capital propio para invertir más de lo que se posee" },
        { "letra": "B", "texto": "Una estrategia de diversificación" },
        { "letra": "C", "texto": "Un tipo de impuesto" },
        { "letra": "D", "texto": "Una auditoría financiera" }
      ],
      "respuesta_correcta": 0,
      "explicacion": "El apalancamiento permite invertir más dinero del que se posee usando crédito, amplificando ganancias y pérdidas.",
      "dificultad": "media"
    }
  ],
  6: [
    {
      "pregunta": "¿Qué es un Fondo Común de Inversión (FCI)?",
      "opciones": [
        { "letra": "A", "texto": "Una empresa de seguros" },
        { "letra": "B", "texto": "Un conjunto de dinero de varios inversores administrado profesionalmente" },
        { "letra": "C", "texto": "Un banco comercial" },
        { "letra": "D", "texto": "Un depósito a plazo fijo" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "Un FCI es un instrumento de inversión colectiva donde múltiples inversores contribuyen capital que es administrado por un profesional.",
      "dificultad": "facil"
    },
    {
      "pregunta": "¿Cuál es el principal beneficio de invertir en Fondos Comunes?",
      "opciones": [
        { "letra": "A", "texto": "Obtener ganancias garantizadas" },
        { "letra": "B", "texto": "Diversificación y gestión profesional" },
        { "letra": "C", "texto": "No pagar impuestos" },
        { "letra": "D", "texto": "Acceso exclusivo a empresas privadas" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "Los fondos ofrecen diversificación inmediata y gestión por profesionales, reduciendo riesgo individual.",
      "dificultad": "facil"
    },
    {
      "pregunta": "¿Qué es el NAV (Net Asset Value)?",
      "opciones": [
        { "letra": "A", "texto": "El valor nominal de las acciones" },
        { "letra": "B", "texto": "El valor neto de la cuota/acción del fondo" },
        { "letra": "C", "texto": "El beneficio anual del fondo" },
        { "letra": "D", "texto": "El rendimiento mínimo garantizado" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "El NAV es el valor unitario de cada cuota del fondo, calculado como activos netos divididos por cantidad de cuotas.",
      "dificultad": "media"
    },
    {
      "pregunta": "¿Qué es un Fideicomiso?",
      "opciones": [
        { "letra": "A", "texto": "Un contrato entre dos personas físicas" },
        { "letra": "B", "texto": "Un contrato donde se transfiere propiedad para cumplir un fin específico" },
        { "letra": "C", "texto": "Un tipo de seguro" },
        { "letra": "D", "texto": "Una inversión en bolsa" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "El fideicomiso es un contrato donde la propiedad se transfiere a un fiduciario para administrarla según instrucciones específicas.",
      "dificultad": "media"
    },
    {
      "pregunta": "¿Cuál es la diferencia entre un Fondo de Renta Fija y uno de Renta Variable?",
      "opciones": [
        { "letra": "A", "texto": "Solo se diferencian en comisiones" },
        { "letra": "B", "texto": "El de RF invierte en bonos y el de RV en acciones, con diferentes perfiles de riesgo" },
        { "letra": "C", "texto": "No hay diferencia real" },
        { "letra": "D", "texto": "El de RV es siempre más rentable" }
      ],
      "respuesta_correcta": 1,
      "explicacion": "Los fondos de RF buscan ingresos estables con menor riesgo; los de RV buscan crecimiento con mayor volatilidad.",
      "dificultad": "media"
    }
  ]
};

async function insertQuestions() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    console.error('❌ Error: Missing Supabase credentials');
    process.exit(1);
  }

  const client = createClient(url, key);
  let total = 0;

  try {
    for (const [moduleId, questions] of Object.entries(QUESTIONS_DATA)) {
      for (const q of questions) {
        const data = {
          module_id: parseInt(moduleId),
          pregunta: q.pregunta,
          opciones: JSON.stringify(q.opciones.map(opt => ({
            letra: opt.letra,
            texto: opt.texto
          }))),
          respuesta_correcta: q.respuesta_correcta,
          explicacion: q.explicacion,
          dificultad: q.dificultad || 'media'
        };

        const { error } = await client.from('questions').insert(data);
        if (error) {
          console.error(`❌ Error inserting question: ${error.message}`);
        } else {
          total++;
          process.stdout.write(`\r✓ Inserted ${total} questions...`);
        }
      }
    }

    console.log(`\n\n✅ Successfully inserted ${total} questions!`);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

insertQuestions();
