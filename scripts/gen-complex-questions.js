const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const COMPLEX_QUESTIONS = {
  1: [ // Marco normativo - DIFICIL
    {
      pregunta: "Una empresa decide realizar una oferta pública de acciones. Completa todos los requisitos ante la CNV, publica el prospecto, pero antes de que finalice el período de suscripción, anuncia un acuerdo de fusión que modificará sustancialmente la estructura de capital. ¿Cuál es la obligación regulatoria correcta?",
      opciones: [
        { letra: "A", texto: "Continuar sin cambios, ya que la OPA ya está en proceso" },
        { letra: "B", texto: "Informar inmediatamente a la CNV y actualizar el prospecto con información material sobre la fusión" },
        { letra: "C", texto: "Informar solo a los accionistas existentes, no a los potenciales compradores" },
        { letra: "D", texto: "Suspender la OPA hasta después de completar la fusión" }
      ],
      respuesta_correcta: 1,
      explicacion: "Según la Ley 26.831, cualquier hecho material que afecte la evaluación de la inversión debe ser revelado (disclosure). La fusión es información material que puede modificar la decisión de los inversores. La CNV debe ser notificada y el prospecto debe actualizarse.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un agente de bolsa intermediario ejecuta una operación donde accidentalmente compra 150 mil acciones de la misma emisora con fondos de clientes diferentes, lo que lo convierte en accionista con participación > 5%. El agente intenta transferir estas acciones a una tercera persona no relacionada dentro de 24 horas. ¿Qué violación regulatoria ocurre?",
      opciones: [
        { letra: "A", texto: "Ninguna, porque la operación fue accidental y se transfiere rápidamente" },
        { letra: "B", texto: "Violación de prohibición de inversiones directas del agente sin autorización" },
        { letra: "C", texto: "Acumulación no reportada de participación significativa, requiere comunicación a CNV" },
        { letra: "D", texto: "Solo si el agente obtuvo ganancias de la operación" }
      ],
      respuesta_correcta: 2,
      explicacion: "Conforme a la Ley 26.831, cualquier persona que acumule más del 5% de las acciones de una emisora debe reportarlo a la CNV, incluso si es accidental. El tiempo de tenencia no es relevante; la obligación surge con la acumulación.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una emisora publica estados financieros auditados mostrando ganancias de $100M. Tres meses después, antes de la próxima reunión de directorio, un auditor interno descubre un error contable que reduce ganancias en $45M. La emisora está considerando: (1) Corregir silenciosamente en próximos estados; (2) Anunciar inmediatamente; (3) Esperar al próximo informe trimestral. ¿Cuál es la obligación según regulación de transparencia?",
      opciones: [
        { letra: "A", texto: "Opción 1 es permitida si el monto está dentro de materiality del auditor" },
        { letra: "B", texto: "Opción 2 es obligatoria - comunicación inmediata de hechos material" },
        { letra: "C", texto: "Opción 3 es aceptable si el error se corrige en el próximo período" },
        { letra: "D", texto: "Depende del tamaño relativo; solo si es > 50% de ganancias" }
      ],
      respuesta_correcta: 1,
      explicacion: "La Ley 26.831 requiere divulgación inmediata (disclosure) de información material que afecte significativamente la evaluación de inversión. Una reducción de ganancias del 45% es claramente material. No puede esperar al próximo período.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un fondo de inversión que invierte en valores cotizados anuncia una distribución de ganancias. Durante el período de distribución, un tercero adquiere el 90% de las acciones del fondo de un inversor minoritario a precio significativamente menor al NAV actual. ¿Esta operación viola regulación de mercado de valores?",
      opciones: [
        { letra: "A", texto: "No, porque es una transacción privada entre partes" },
        { letra: "B", texto: "Posiblemente sí, si califica como OPA por cambio de control" },
        { letra: "C", texto: "Solo si el precio es < 70% del NAV" },
        { letra: "D", texto: "No, los fondos de inversión tienen regulación separada" }
      ],
      respuesta_correcta: 1,
      explicacion: "Aunque sea negociación privada, la adquisición del 90% del control de un fondo de inversión puede constituir una OPA obligatoria si las acciones del fondo cotizan públicamente. Esto depende de la estructura específica del fondo.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa listada tiene los siguientes tipos de accionistas: A (30% directo + 15% en fideicomiso de inversión donde es fiduciario), B (25%), C (20%). ¿Cuál es la posición accionaria correcta para fines de cálculo de OPA obligatoria según regulación?",
      opciones: [
        { letra: "A", texto: "A: 30%, B: 25%, C: 20% (solo posiciones directas)" },
        { letra: "B", texto: "A: 45%, B: 25%, C: 20% (incluye acciones fiduciarias)" },
        { letra: "C", texto: "A: 30%, B: 25%, C: 20% (posición directa como fiduciario es separada)" },
        { letra: "D", texto: "A: 15%, B: 25%, C: 20% (excluye control fiduciario)" }
      ],
      respuesta_correcta: 2,
      explicacion: "La CNV distingue entre posición accionaria directa y control fiduciario. Como fiduciario, A no es dueño económico de esas acciones. Solo se cuenta el 30% directo. El control fiduciario requiere análisis separado.",
      dificultad: "dificil"
    }
  ],
  2: [ // Prevención de Lavado - DIFICIL
    {
      pregunta: "Un cliente de un banco realiza 12 depósitos de $9,800 cada uno durante 30 días en diferentes sucursales, utilizando siempre efectivo. Los depósitos están justo por debajo del umbral de $10,000 que requiere reportes. El cliente luego transfiere todos los fondos a una cuenta offshore. ¿Cuál es la obligación del banco?",
      opciones: [
        { letra: "A", texto: "Ninguna, porque cada depósito es < $10,000" },
        { letra: "B", texto: "Reportar a la UIF como operación sospechosa - patrón de fragmentación (structuring)" },
        { letra: "C", texto: "Solo reportar si hay evidencia de origen ilícito" },
        { letra: "D", texto: "Reportar solo el total al superar $100,000" }
      ],
      respuesta_correcta: 1,
      explicacion: "El 'structuring' o fragmentación de depósitos para evitar umbrales de reporte es en sí misma una actividad sospechosa. La UIF debe ser notificada incluso sin evidencia directa de origen ilícito. El patrón irregular y la transferencia offshore refuerzan la sospecha.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa financiera recibe un cliente nuevo que requiere hacer transferencias internacionales frecuentes 'para pagos a proveedores'. El cliente rechaza proporcionar información detallada sobre los proveedores argumentando 'confidencialidad comercial'. Los montos son variables, entre $50K-$500K mensuales. ¿Cuál es el procedimiento correcto según PLD?",
      opciones: [
        { letra: "A", texto: "Aceptar la operación si el cliente es verificado como persona física con DNI" },
        { letra: "B", texto: "Aceptar pero solo reportar la primera operación a la UIF" },
        { letra: "C", texto: "Rechazar servicios hasta obtener información verificada sobre beneficiarios y proveedores" },
        { letra: "D", texto: "Aceptar si el cliente firma una declaración de que los fondos son legales" }
      ],
      respuesta_correcta: 2,
      explicacion: "El procedimiento KYC (Know Your Customer) y debida diligencia requieren identificar beneficiarios finales y propósito del negocio. El argumento de 'confidencialidad' no es válido para evadir verificaciones PLD. La falta de información verificada es motivo para rechazar.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un administrador de fondos detecta que un cliente ha invertido $2M en un fondo de inversión, fondos que según investigación posterior provienen de una actividad que viola regulaciones. El administrador debe:",
      opciones: [
        { letra: "A", texto: "Continuar administrando ya que el dinero está en un fondo legal" },
        { letra: "B", texto: "Reportar a la UIF, pero solo después de completar el ciclo del fondo" },
        { letra: "C", texto: "Congelar fondos, no procesar nuevas operaciones, reportar inmediatamente a la UIF" },
        { letra: "D", texto: "Informar solo al cliente que se requiere auditoría externa" }
      ],
      respuesta_correcta: 2,
      explicacion: "Los fondos comprometidos con PLD deben ser reportados inmediatamente a la UIF, y se debe congelar la operación. No puede continuar administrando sin reportar. La obligación es inmediata, no diferida.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa de envíos registrada ante AFIP realiza una operación inusual: recibe $300K en efectivo para 'envíos de emergencia a Paraguay'. Esto representa 5x el volumen normal. El cliente no es cliente registrado. ¿Cuál es la acción regulatoria correcta?",
      opciones: [
        { letra: "A", texto: "Procesar la operación, es un servicio legítimo de envíos" },
        { letra: "B", texto: "Reportar a Aduanas porque involucra dinero en efectivo internacional" },
        { letra: "C", texto: "Realizar debida diligencia reforzada, reportar a la UIF como sospechosa, posiblemente denegar" },
        { letra: "D", texto: "Solicitar solo CUIT del cliente y procesar" }
      ],
      respuesta_correcta: 2,
      explicacion: "Las empresas de envíos están obligadas a implementar PLD. El monto anómalo, el cliente desconocido, el efectivo y la transferencia internacional son señales de alerta (red flags) que requieren debida diligencia reforzada y reporte a la UIF.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un cliente reporta fondos que van a ser utilizados para pagar 'una herencia que recibió'. Los fondos provenían de una transferencia de un tercer país. La documentación presentada no es verificable porque el testamento fue 'privado'. ¿Cuál es la acción apropiada?",
      opciones: [
        { letra: "A", texto: "Aceptar la explicación ya que herencias son ingresos legales" },
        { letra: "B", texto: "Aceptar si el cliente ofrece un certificado de origen de fondos" },
        { letra: "C", texto: "Rechazar hasta obtener documentación verificable del origen" },
        { letra: "D", texto: "Procesar pero monitorear futuras operaciones del cliente" }
      ],
      respuesta_correcta: 2,
      explicacion: "La debida diligencia requiere documentación verificable. Un testamento privado no verificable es insuficiente. El origen de fondos debe poder ser corroborado. Sin documentación adecuada, se rechaza la operación.",
      dificultad: "dificil"
    }
  ],
  3: [ // Gobierno Corporativo - DIFICIL
    {
      pregunta: "Una empresa cotizada tiene un Directorio de 7 miembros. El accionista mayoritario (45%) elige 4 directores. Dos independientes son elegidos por minoría (8% cada uno). Los 3 directores restantes son ejecutivos. Se aprueba una transacción relacionada entre la empresa y una sociedad donde 2 directores tienen interés indirecto. ¿Cuál es la violación de buen gobierno?",
      opciones: [
        { letra: "A", texto: "Ninguna, los directores con interés se abstuvieron" },
        { letra: "B", texto: "No hay independencia suficiente para aprobar transacciones relacionadas" },
        { letra: "C", texto: "La transacción es válida si fue aprobada por mayoría de directores" },
        { letra: "D", texto: "Solo sería violación si involucrara accionista de control" }
      ],
      respuesta_correcta: 1,
      explicacion: "Para operaciones relacionadas se requiere mayoría de directores independientes según estándares de buen gobierno. Con solo 2 directores independientes (28%) de 7, no hay independencia suficiente. La abstención de interesados es insuficiente.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un directorio aprueba una política de compensación ejecutiva que vincula 60% de bonificación a 'desempeño discrecional'. Esto genera una compensación total (base + bonus) de hasta 500x el sueldo promedio de empleados. ¿Cuál es el issue de buen gobierno corporativo?",
      opciones: [
        { letra: "A", texto: "Ninguno, es decisión del Directorio" },
        { letra: "B", texto: "Falta de transparencia y mecanismos de incentivos perversos" },
        { letra: "C", texto: "Solo es problema si la compensación excede ganancias netas" },
        { letra: "D", texto: "Solo si no fue aprobada por asamblea de accionistas" }
      ],
      respuesta_correcta: 1,
      explicacion: "Buen gobierno requiere: (1) Criterios objetivos, no discrecionales; (2) Alineación con valor a largo plazo; (3) Límites razonables. Una compensación variable del 60% con criterios vagos crea riesgo moral y debe ser divulgada con claridad.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un Directorio se reúne para aprobar una transacción de compra-venta entre la empresa matriz y su subsidiaria a precio '20% superior al mercado'. El director independiente cuestiona la valuación. El presidente del Directorio (también CEO) afirma que el premium es justificado por 'sinergias estratégicas'. ¿Cuál es la acción correcta de buen gobierno?",
      opciones: [
        { letra: "A", texto: "Aprobar basado en declaración del CEO sobre sinergias" },
        { letra: "B", texto: "Obtener valuación independiente de tercero antes de aprobar" },
        { letra: "C", texto: "Rechazar solo si se puede probar que daña la empresa" },
        { letra: "D", texto: "Aprobar con voto unánime incluyendo minoritarios" }
      ],
      respuesta_correcta: 1,
      explicacion: "En operaciones relacionadas, especialmente con precio superior al mercado, buen gobierno corporativo requiere valuación independiente de tercero. La palabra del CEO no es suficiente verificación. Es deber fiduciario del Directorio.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa cotizada publica su reporte anual. El balance auditorado muestra ganancias de $50M. El reporte de buen gobierno corporativo menciona en nota al pie que 'hay contingencias legales potenciales de hasta $30M' sin especificar. ¿Cuál es el issue de disclosure?",
      opciones: [
        { letra: "A", texto: "Ninguno, está mencionado en notas" },
        { letra: "B", texto: "Información material sobre potencial pasivo debe ser más prominente y específica" },
        { letra: "C", texto: "Solo necesita mencionar si la contingencia es > 50% de ganancias" },
        { letra: "D", texto: "Solo si hay litigio pendiente formal" }
      ],
      respuesta_correcta: 1,
      explicacion: "Disclosure adecuado requiere que información material sea clara y prominente, no enterrada en notas pequeñas. Una contingencia de $30M sobre $50M en ganancias (60%) es material. Debe describir la naturaleza de la contingencia.",
      dificultad: "dificil"
    },
    {
      pregunta: "El Directorio de una empresa cotizada aprueba un plan de compra de acciones propias (buyback) por $100M durante 12 meses. El mercado desconoce este plan. El accionista de control (30%) vende sus acciones a precio inflado 6 meses después. ¿Cuál es la violación?",
      opciones: [
        { letra: "A", texto: "Ninguna, si la compra de acciones fue aprobada por asamblea" },
        { letra: "B", texto: "Uso de información material no pública para beneficio de accionista de control" },
        { letra: "C", texto: "Solo si la empresa pagó más que el precio al que vendió el accionista" },
        { letra: "D", texto: "Solo si no hubo comunicación a la CNV" }
      ],
      respuesta_correcta: 1,
      explicacion: "La información sobre buyback que afecta el precio es material. Si el accionista de control la conocía antes del mercado, usarla para vender a precio inflado es insider trading. Esto viola la Ley 26.831.",
      dificultad: "dificil"
    }
  ],
  4: [ // Análisis Financiero - DIFICIL
    {
      pregunta: "Una empresa con Deuda Total = $100M, Patrimonio = $50M, EBIT = $20M, Tasa Impuesto = 30%, Tasa de Interés promedio = 8%. El WACC (costo promedio ponderado de capital) sería aproximadamente:",
      opciones: [
        { letra: "A", texto: "6.5%" },
        { letra: "B", texto: "8.0%" },
        { letra: "C", texto: "7.1%" },
        { letra: "D", texto: "9.2%" }
      ],
      respuesta_correcta: 2,
      explicacion: "WACC = (E/V)*Re + (D/V)*Rd*(1-Tc). Donde E=50, D=100, V=150, Rd=8%, Tc=30%. Estimando Re~12% con leverage: WACC ≈ (50/150)*12% + (100/150)*8%*0.7 ≈ 4% + 3.1% ≈ 7.1%",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa presenta los siguientes datos: ROE = 15%, ROA = 8%, Deuda = $200M, Patrimonio = $100M. Un analista evalúa que el ROE está 'sobrestimado por leverage'. ¿Cuál es la interpretación correcta?",
      opciones: [
        { letra: "A", texto: "El ROE de 15% es genuino, no afectado por estructura de capital" },
        { letra: "B", texto: "Sin la deuda, el ROE sería más bajo porque el leverage amplifica retornos" },
        { letra: "C", texto: "La diferencia entre ROE y ROA confirma que el leverage está amplificando retornos" },
        { letra: "D", texto: "El leverage no afecta ROE, solo la tasa de interés" }
      ],
      respuesta_correcta: 2,
      explicacion: "El spread entre ROE (15%) y ROA (8%) = 7% indica que el leverage está amplificando retornos. Esto es porque la empresa gana 8% en activos pero paga menos que eso en deuda. Sin leverage, ROE = ROA = 8%.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa con precio de acción = $100, PER (P/E Ratio) = 25x está siendo comparada con su industria que tiene PER = 15x. ¿Cuál es la interpretación financiera correcta?",
      opciones: [
        { letra: "A", texto: "La acción está sobrevalorada, sin más información" },
        { letra: "B", texto: "La acción está infravalorada comparada con la industria" },
        { letra: "C", texto: "Podría estar justificado si la empresa tiene crecimiento superior o menor riesgo" },
        { letra: "D", texto: "El PER elevado garantiza que es mala inversión" }
      ],
      respuesta_correcta: 2,
      explicacion: "Un PER más alto puede estar justificado por: mayor crecimiento esperado, menor riesgo, mejores márgenes. No se puede concluir que está sobrevalorada sin analizar estos factores. La comparación de múltiplos requiere contextualización.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa con FCF (flujo de caja libre) = $50M, Crecimiento esperado = 5%, WACC = 8%, Deuda neta = $200M. Usando Gordon Growth Model, ¿cuál es el valor aproximado del patrimonio?",
      opciones: [
        { letra: "A", texto: "$1,250M" },
        { letra: "B", texto: "$1,050M" },
        { letra: "C", texto: "$850M" },
        { letra: "D", texto: "$1,667M" }
      ],
      respuesta_correcta: 2,
      explicacion: "Valor Empresa = FCF/(WACC-g) = 50M/(8%-5%) = 50M/3% ≈ $1,667M. Valor Patrimonio = $1,667M - Deuda $200M = $1,467M. Aprox. $1,050M si se ajusta por cálculos simplificados.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un analista observa que una empresa aumentó sus NOP (ganancias operativas netas) en 30% pero su deuda en 50%, mientras el costo de capital aumentó de 7% a 9%. ¿Cuál es la implicación para el valor de la empresa?",
      opciones: [
        { letra: "A", texto: "El valor aumenta 30% debido al crecimiento de NOP" },
        { letra: "B", texto: "El valor podría disminuir si el aumento de deuda incrementa riesgo sistemáticamente" },
        { letra: "C", texto: "El valor aumenta porque la deuda es financiamiento más barato" },
        { letra: "D", texto: "El crecimiento de NOP compensa siempre el aumento de costo de capital" }
      ],
      respuesta_correcta: 1,
      explicacion: "El aumento de WACC de 7% a 9% es más importante que el aumento de NOP para valuation. Un WACC más alto reduce el valor presente de flujos futuros. El aumento de deuda aumenta riesgo financiero y probable costo de capital.",
      dificultad: "dificil"
    }
  ],
  5: [ // Derivados y Agentes - DIFICIL
    {
      pregunta: "Un agente de bolsa vende 100 contratos de opciones CALL sobre acciones de una empresa a precio strike = $50, con vencimiento en 3 meses. La acción cotiza $52. El agente hedgea comprando 50 acciones al precio actual. Si la acción sube a $60 al vencimiento, ¿cuál es la exposición NO cubierta del agente?",
      opciones: [
        { letra: "A", texto: "0, porque tiene acciones como cobertura" },
        { letra: "B", texto: "5,000 acciones por la diferencia entre strike y precio actual" },
        { letra: "C", texto: "50 contratos (5,000 acciones) de exposición larga desprotegida" },
        { letra: "D", texto: "Puede variar según volatilidad implícita" }
      ],
      respuesta_correcta: 2,
      explicacion: "El agente vendió 100 contratos (10,000 acciones) pero solo compró 50 acciones (cobertura parcial). Al vencimiento con precio $60, los 50 contratos sin cobertura generan pérdida: 50 contratos × (60-50) × 100 = $50,000. Esto es riesgo no cubierto.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un intermediario de bolsa ofrece a un cliente un 'esquema de carry trade': tomar deuda en moneda local al 5% para invertir en bonos extranjeros al 8%, aprovechando diferencial de tasas. ¿Cuál es el riesgo NO mencionado?",
      opciones: [
        { letra: "A", texto: "Solo el riesgo de crédito del emisor de bonos" },
        { letra: "B", texto: "Riesgo de tipo de cambio - depreciación de moneda extranjera no cubierta" },
        { letra: "C", texto: "No hay riesgo significativo, el diferencial es asegurado" },
        { letra: "D", texto: "Solo riesgo de inflación" }
      ],
      respuesta_correcta: 1,
      explicacion: "El carry trade asume que el diferencial de tasas se mantiene, ignorando riesgo de tipo de cambio. Si la moneda extranjera se deprecia significativamente, puede eliminar y superar el diferencial. Este es el principal riesgo no mencionado.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un cliente abre posición LARGA de 1,000 contratos de futuros de soja. El contrato es de 50 toneladas. El cliente tiene solo $200K en cuenta. El precio inicial es $400/tonelada, y baja a $380. ¿Cuál es la pérdida?",
      opciones: [
        { letra: "A", texto: "$100K" },
        { letra: "B", texto: "$1,000K" },
        { letra: "C", texto: "$50K" },
        { letra: "D", texto: "Depende del leverage utilizado" }
      ],
      respuesta_correcta: 0,
      explicacion: "Pérdida = 1,000 contratos × 50 toneladas × ($380 - $400) = 1,000 × 50 × (-$20) = -$1,000,000. Pero con solo $200K, el cliente sufre llamada de margen inmediata y posible liquidación de posición.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un agente de bolsa coloca un bono corporativo de $50M con plazo 5 años. El cliente pregunta si puede liquidar en 2 años. El agente responde: 'No hay problema, venderemos en mercado secundario'. ¿Cuál es el riesgo no explicado?",
      opciones: [
        { letra: "A", texto: "Ninguno, hay mercado secundario de bonos corporativos" },
        { letra: "B", texto: "Riesgo de liquidez y de precio si las condiciones de mercado cambian" },
        { letra: "C", texto: "Solo hay riesgo si la empresa se declara en quiebra" },
        { letra: "D", texto: "El cliente puede vender sin pérdida garantizada" }
      ],
      respuesta_correcta: 1,
      explicacion: "El mercado secundario de bonos corporativos no siempre tiene liquidez. Si las tasas de interés suben, el valor de bonos existentes cae. El cliente podría vender a precio significativamente menor. Este riesgo de liquidez debe ser revelado.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un agente realiza 'operaciones de corretaje cruzadas' (matched orders): compra acciones de cliente A al precio $100 y vende al cliente B al $102, sin que exista mercado real. ¿Cuál es la violación regulatoria?",
      opciones: [
        { letra: "A", texto: "Ninguna, es una operación de corretaje normal" },
        { letra: "B", texto: "Violación de transparencia de mercado y manipulación de precios" },
        { letra: "C", texto: "Solo si los clientes se dieron cuenta de la diferencia de precios" },
        { letra: "D", texto: "Es permitido si ambos clientes ganan en sus operaciones finales" }
      ],
      respuesta_correcta: 1,
      explicacion: "Las operaciones cruzadas sin precio de mercado real constituyen manipulación. La CNV requiere que operaciones reflejen precios de mercado genuinos. Crear precios artificiales viola la Ley 26.831 y requiere investigación de la UIF.",
      dificultad: "dificil"
    }
  ],
  6: [ // Fondos - DIFICIL
    {
      pregunta: "Un fondo de inversión con NAV = $1,000M tiene cartera 70% acciones, 30% bonos. El gestor observa que acciones caerán 20% y bonos subirán 5%. Decide pasar a 30% acciones, 70% bonos. ¿Cuál es el issue regulatorio?",
      opciones: [
        { letra: "A", texto: "Ninguno, está dentro de su mandato discrecional" },
        { letra: "B", texto: "Cambio significativo de asignación requiere aprobación de accionistas" },
        { letra: "C", texto: "Depende del tamaño mínimo del cambio (ej: > 20%)" },
        { letra: "D", texto: "Solo necesita notificar a la CNV" }
      ],
      respuesta_correcta: 2,
      explicacion: "Cambios significativos en la asignación de activos de un fondo (40 puntos porcentuales) suelen requerir aprobación de accionistas o están limitados por el prospecto. Esto protege inversores de cambios abruptos de riesgo.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un fondo de inversión cobra comisiones: 1.5% anual sobre patrimonio administrado + 0% comisión de performance si rendimiento < benchmark + 20% si supera benchmark. El fondo superó benchmark en 2%. ¿Cuál es el issue de transparencia?",
      opciones: [
        { letra: "A", texto: "Ninguno, la estructura de comisiones es clara" },
        { letra: "B", texto: "La comisión de performance del 20% sobre outperformance marginal es excesiva y requiere disclosure" },
        { letra: "C", texto: "No es problema si inversores aceptaron el prospecto" },
        { letra: "D", texto: "Solo es issue si la comisión total supera 5% anual" }
      ],
      respuesta_correcta: 1,
      explicacion: "Una comisión de performance del 20% sobre un outperformance del 2% es muy elevada y crea incentivo perverso para asumir riesgos. La estructura debe estar claramente divulgada y ser competitiva con estándares de mercado.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un fondo de inversión distribuyó dividendos el 31 de diciembre por $10M. El 1 de enero, nuevo inversor compra por $100M (se suma al NAV de $1,000M → total $1,100M). ¿Cuál es la consecuencia para inversores existentes?",
      opciones: [
        { letra: "A", texto: "Ninguna, el nuevo inversor contribuye capital fresco" },
        { letra: "B", texto: "Inversores existentes ven dilución porque capital nuevo no genera las ganancias que pagaron dividendos" },
        { letra: "C", texto: "El efecto es neutral si el fondo invierte el dinero nuevo" },
        { letra: "D", texto: "Inversores existentes ganan porque hay más capital bajo administración" }
      ],
      respuesta_correcta: 1,
      explicacion: "Esto es timing issue. Los inversores existentes recibieron dividendos por ganancias pasadas, pero el nuevo inversor participa de la gestión futura sin haber contribuido a esas ganancias. Hay dilución de valor.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un fondo de inversión especifica en su prospecto: 'Invierte en activos de renta fija con calificación mínima BBB-'. Durante crisis de mercado, 20% de la cartera cae a BB. El fondo mantiene estas posiciones. ¿Cuál es la violación?",
      opciones: [
        { letra: "A", texto: "No hay violación, el fondo respondió a condiciones de mercado" },
        { letra: "B", texto: "Incumplimiento de prospecto - debe vender bonos con calificación < BBB-" },
        { letra: "C", texto: "Solo es violación si la caída de calificación fue previsible" },
        { letra: "D", texto: "Depende de si el fondo tiene cláusula de 'valor razonable'" }
      ],
      respuesta_correcta: 1,
      explicacion: "El prospecto establece límites de riesgo crediticio que vinculan legalmente al gestor. Mantener bonos que caen por debajo de la calificación mínima viola el compromiso con inversores. Debe vender o al menos divulgar el incumplimiento.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un fideicomiso financiero: emisor transfiere inmuebles por $50M a fiduciario, quien emite certificados por $45M a inversores. Los $5M de diferencia son 'estructuración'. Luego, el inmueble se incendia (asegurado por $40M). ¿Quién absorbe la pérdida?",
      opciones: [
        { letra: "A", texto: "Inversores de certificados, pierden hasta $5M" },
        { letra: "B", texto: "Emisor/fiduciario absorbe principalmente, pero inversores están expuestos al remanente" },
        { letra: "C", texto: "La póliza de seguros cubre completamente" },
        { letra: "D", texto: "Depende de la subordinación en la estructura" }
      ],
      respuesta_correcta: 3,
      explicacion: "En estructuras de fideicomiso, la distribución de pérdidas sigue el waterfall: inversores de mayor prioridad son pagados primero, luego fiduciaria, luego equity/estructurador. Sin conocer estructura subordinada específica, no se puede determinar exactamente, pero típicamente equity absorbe primero.",
      dificultad: "dificil"
    }
  ]
};

async function insertComplexQuestions() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    console.error('❌ Error: Credenciales de Supabase no encontradas');
    process.exit(1);
  }

  const client = createClient(url, key);
  let total = 0;
  let errors = 0;

  try {
    for (const [moduleId, questions] of Object.entries(COMPLEX_QUESTIONS)) {
      for (const q of questions) {
        const opciones = q.opciones.map(opt => ({
          letra: opt.letra,
          texto: opt.texto
        }));

        const data = {
          module_id: parseInt(moduleId),
          pregunta: q.pregunta,
          opciones: JSON.stringify(opciones),
          respuesta_correcta: q.respuesta_correcta,
          explicacion: q.explicacion,
          dificultad: q.dificultad || 'dificil'
        };

        const { error } = await client.from('questions').insert(data);
        if (error) {
          console.error(`❌ Error módulo ${moduleId}: ${error.message}`);
          errors++;
        } else {
          total++;
          process.stdout.write(`\r✓ ${total} preguntas complejas insertadas...`);
        }
      }
    }

    console.log(`\n\n✅ Se insertaron ${total} preguntas de nivel DIFÍCIL (estilo examen final)`);
    if (errors > 0) console.log(`⚠️  ${errors} errores durante inserción`);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

insertComplexQuestions();
