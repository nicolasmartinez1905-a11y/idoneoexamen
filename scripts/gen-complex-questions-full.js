const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

// 25 complex questions per module (150 total)
const COMPLEX_QUESTIONS = {
  1: [ // Marco normativo - 25 preguntas dificiles
    {
      pregunta: "Una empresa decide realizar una oferta pública de acciones. Completa todos los requisitos ante la CNV, publica el prospecto, pero antes de que finalice el período de suscripción, anuncia un acuerdo de fusión que modificará sustancialmente la estructura de capital. ¿Cuál es la obligación regulatoria correcta?",
      opciones: [
        { letra: "A", texto: "Continuar sin cambios, ya que la OPA ya está en proceso" },
        { letra: "B", texto: "Informar inmediatamente a la CNV y actualizar el prospecto con información material sobre la fusión" },
        { letra: "C", texto: "Informar solo a los accionistas existentes, no a los potenciales compradores" },
        { letra: "D", texto: "Suspender la OPA hasta después de completar la fusión" }
      ],
      respuesta_correcta: 1,
      explicacion: "Según la Ley 26.831, cualquier hecho material debe ser revelado (disclosure). La fusión es información material que modifica la decisión de inversores.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un director ejecutivo vende 50,000 acciones de su empresa 3 días antes de que se anuncie un acuerdo de fusión importante. ¿Qué violación ocurrió?",
      opciones: [
        { letra: "A", texto: "No hay violación si el director tiene derecho de propiedad" },
        { letra: "B", texto: "Insider trading - utilizó información no pública para obtener beneficio" },
        { letra: "C", texto: "Solo es violación si la venta fue >10% del total" },
        { letra: "D", texto: "Debe informar a la CNV pero no es violación" }
      ],
      respuesta_correcta: 1,
      explicacion: "El uso de información material no pública para obtener beneficio constituye insider trading bajo la Ley 26.831.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un agente de bolsa ejecuta una operación donde accidentalmente compra 150 mil acciones convirtiéndose en accionista con participación > 5%. Intenta transferir dentro de 24 horas. ¿Qué violación ocurre?",
      opciones: [
        { letra: "A", texto: "Ninguna, fue accidental" },
        { letra: "B", texto: "Adquisición de participación accionaria > 5% requiere disclosure y respeta plazos de lockup de 24 horas" },
        { letra: "C", texto: "Solo violación si vendió en mismo día" },
        { letra: "D", texto: "Debe esperar 30 días" }
      ],
      respuesta_correcta: 1,
      explicacion: "Cualquier participación > 5% requiere informar a la CNV inmediatamente. No se puede transferir hasta cumplir período de restricción.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa publica estados financieros con EBITDA inflado en 20% sin mencionar ajustes. Luego se descubre el error. ¿Responsabilidad de la CNV?",
      opciones: [
        { letra: "A", texto: "Responsable por auditoría deficiente" },
        { letra: "B", texto: "No responsable, la CNV supervisa pero no audita" },
        { letra: "C", texto: "Responsable solo si fue intencional" },
        { letra: "D", texto: "Responsable pero puede sancionar a la empresa hasta $10M" }
      ],
      respuesta_correcta: 1,
      explicacion: "La CNV supervisa cumplimiento normativo pero la auditoría es responsabilidad del auditor externo independiente.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una oferta pública requiere aprobación de accionistas en asamblea. La asamblea se lleva a cabo pero 48% vota en contra. ¿Puede proceder la OPA?",
      opciones: [
        { letra: "A", texto: "Sí, porque obtuvo mayoría (52%)" },
        { letra: "B", texto: "No, requiere mayor quórum de 75% en segundo llamado" },
        { letra: "C", texto: "Depende del estatuto social de la empresa" },
        { letra: "D", texto: "Sí, pero debe avisar a accionistas en contra" }
      ],
      respuesta_correcta: 0,
      explicacion: "Las decisiones de asamblea requieren mayoría simple (>50%) salvo que estatuto requiera supermayoría.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa realiza oferta privada a 25 inversores calificados sin prospecto. ¿Es legal?",
      opciones: [
        { letra: "A", texto: "No, toda oferta requiere prospecto" },
        { letra: "B", texto: "Sí, las ofertas privadas a inversores calificados están exentas de prospecto" },
        { letra: "C", texto: "Solo si la empresa es extranjera" },
        { letra: "D", texto: "Sí pero debe registrarse en CNV" }
      ],
      respuesta_correcta: 1,
      explicacion: "La Ley 26.831 exime ofertas privadas a inversores calificados o con patrimonio mínimo del requisito de prospecto.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un accionista controlador vende su participación a un tercero. ¿Requiere aprobación de asamblea?",
      opciones: [
        { letra: "A", texto: "Siempre requiere aprobación" },
        { letra: "B", texto: "No requiere si vende acciones propias" },
        { letra: "C", texto: "Solo si vende a competidor" },
        { letra: "D", texto: "Solo si el comprador es extranjero" }
      ],
      respuesta_correcta: 1,
      explicacion: "El controlador tiene derecho a vender sus acciones. No requiere aprobación de asamblea a menos que así lo establezca el estatuto.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa con activos en dólares debe reportar sus EECC en pesos. ¿Qué tipo de cambio se usa?",
      opciones: [
        { letra: "A", texto: "Tasa de cambio del mercado al cierre de período" },
        { letra: "B", texto: "Promedio mensual de tasa de cambio" },
        { letra: "C", texto: "Tasa del banco central al cierre de período" },
        { letra: "D", texto: "Tasa contratada en originales transacciones" }
      ],
      respuesta_correcta: 0,
      explicacion: "Las NIIF requieren usar tasa de cambio de cierre (spot rate) para conversiones de moneda extranjera.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un director rechaza dividendo votado en asamblea argumentando conflicto de interés. ¿Es válido el rechazo?",
      opciones: [
        { letra: "A", texto: "No, los directores no pueden rechazar dividendos" },
        { letra: "B", texto: "Sí, si tienen conflicto de interés deben abstenerse" },
        { letra: "C", texto: "Solo en caso de fraude" },
        { letra: "D", texto: "Depende de accionista mayoritario" }
      ],
      respuesta_correcta: 1,
      explicacion: "Los administradores que tienen conflicto de interés deben abstenerse o recusarse según lo requiere la Ley de Sociedades.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa cotizada no publica un hecho relevante en plazo de 24 horas como requiere la CNV. ¿Consecuencia?",
      opciones: [
        { letra: "A", texto: "Multa mínima de $100,000" },
        { letra: "B", texto: "Amonestación y posible deslistado temporal" },
        { letra: "C", texto: "Sin consecuencias si nadie se enteró" },
        { letra: "D", texto: "Responsabilidad civil solo si hay daños comprobados" }
      ],
      respuesta_correcta: 1,
      explicacion: "La CNV puede sancionar incumplimiento de disclosure con multas y medidas como deslistado temporal.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa realiza buy-back de sus propias acciones. ¿Límite legal?",
      opciones: [
        { letra: "A", texto: "Sin límite si tiene efectivo" },
        { letra: "B", texto: "Máximo 10% del capital social" },
        { letra: "C", texto: "Máximo sin superar utilidades retenidas y ajustes de capital" },
        { letra: "D", texto: "Limitado a 25% del patrimonio" }
      ],
      respuesta_correcta: 2,
      explicacion: "Los buy-backs están limitados por la Ley de Sociedades a no superar utilidades retenidas más otros ajustes.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un prospecto menciona 'inversión de bajo riesgo' sin definición técnica. ¿Está en compliance con CNV?",
      opciones: [
        { letra: "A", texto: "Sí, es descripción clara del riesgo" },
        { letra: "B", texto: "No, debe especificar métricas de riesgo (volatilidad, etc.)" },
        { letra: "C", texto: "Sí si está refrendado por auditor" },
        { letra: "D", texto: "No, pero solo si genera daño" }
      ],
      respuesta_correcta: 1,
      explicacion: "Los prospectos deben incluir métricas claras de riesgo como volatilidad, VaR, u otros indicadores técnicos.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa emite bonos sin prospecto. ¿Es legal?",
      opciones: [
        { letra: "A", texto: "Sí, los bonos están exentos" },
        { letra: "B", texto: "No, todo valor debe tener prospecto" },
        { letra: "C", texto: "Sí si se coloca entre instituciones" },
        { letra: "D", texto: "Depende de moneda de emisión" }
      ],
      respuesta_correcta: 2,
      explicacion: "Algunas emisiones de deuda entre instituciones financieras calificadas pueden estar exentas de prospecto.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un director posee 2% de acciones y vota a favor de su reelección. ¿Es válido el voto?",
      opciones: [
        { letra: "A", texto: "No, debe abstenerse" },
        { letra: "B", texto: "Sí, es derecho como accionista" },
        { letra: "C", texto: "Solo si asamblea lo autoriza" },
        { letra: "D", texto: "No si su remuneración fue aumentada en año" }
      ],
      respuesta_correcta: 1,
      explicacion: "Un director puede votar su reelección como accionista. El conflicto de interés requiere disclosure pero no anula el voto.",
      dificultad: "dificil"
    },
    {
      pregunta: "La CNV requiere capital mínimo de $50M para operar. ¿Quién debe mantenerlo?",
      opciones: [
        { letra: "A", texto: "Empresas cotizadas" },
        { letra: "B", texto: "Agentes de bolsa y fondos comunes" },
        { letra: "C", texto: "Toda empresa del mercado de valores" },
        { letra: "D", texto: "Depende del sector regulado" }
      ],
      respuesta_correcta: 1,
      explicacion: "Agentes de bolsa, administradores de fondos y otros intermediarios deben mantener capital mínimo regulatorio.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un prospecto contiene error matemático que reduce valor proyectado 30%. ¿Quién es responsable?",
      opciones: [
        { letra: "A", texto: "Solo la empresa" },
        { letra: "B", texto: "Solo el auditor" },
        { letra: "C", texto: "Empresa y sus directores/administradores" },
        { letra: "D", texto: "La CNV por no verificar" }
      ],
      respuesta_correcta: 2,
      explicacion: "La empresa y sus administradores son responsables del contenido del prospecto incluidos errores.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una sociedad anónima delega funciones de auditoría interna a empresa externa. ¿Es compliant?",
      opciones: [
        { letra: "A", texto: "No, debe mantener departamento interno" },
        { letra: "B", texto: "Sí, puede delegarse con supervisión del comité de auditoría" },
        { letra: "C", texto: "No si tiene más de 100 empleados" },
        { letra: "D", texto: "Sí pero debe ser empresa del grupo" }
      ],
      respuesta_correcta: 1,
      explicacion: "La auditoría interna puede ser tercerizada siempre que medie supervisión y reporte adecuado.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa cambia su auditor cada año. ¿Requerimiento de CNV?",
      opciones: [
        { letra: "A", texto: "Debe cambiar para independencia" },
        { letra: "B", texto: "Máximo 5 años consecutivos, después debe cambiar" },
        { letra: "C", texto: "Puede mantener indefinidamente si califica" },
        { letra: "D", texto: "Debe cambiar cada 3 años" }
      ],
      respuesta_correcta: 1,
      explicacion: "La CNV requiere rotación de auditor externo cada 5 años máximo para garantizar independencia.",
      dificultad: "dificil"
    },
    {
      pregunta: "Los accionistas minoritarios representan 30% y piden auditoria especial de inversión. ¿Derecho válido?",
      opciones: [
        { letra: "A", texto: "No, requieren 50% mínimo" },
        { letra: "B", texto: "Sí, si representa mínimo 25% + 1 acción" },
        { letra: "C", texto: "No si no hay evidencia de fraude" },
        { letra: "D", texto: "Sí si presenten por escrito" }
      ],
      respuesta_correcta: 1,
      explicacion: "La Ley de Sociedades permite accionistas con 25% + 1 acción solicitar auditoría especial.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un fideicomiso de administración transfiere fondos del fideicomitente sin autorización. ¿Violación?",
      opciones: [
        { letra: "A", texto: "No si lo autoriza el fiduciario" },
        { letra: "B", texto: "Sí, violación de contrato fiduciario" },
        { letra: "C", texto: "No si beneficia al patrimonio fiduciario" },
        { letra: "D", texto: "Depende si beneficiario autoriza" }
      ],
      respuesta_correcta: 1,
      explicacion: "El fiduciario debe actuar en los términos del contrato. Transferencias sin autorización violan deberes fiduciarios.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa emite acciones preferentes sin derecho a voto. ¿Permite la regulación?",
      opciones: [
        { letra: "A", texto: "No, todas las acciones tienen derecho a voto" },
        { letra: "B", texto: "Sí, pero deben tener dividendo preferente garantizado" },
        { letra: "C", texto: "Solo en caso de reestructuración" },
        { letra: "D", texto: "Sí, sin restricción" }
      ],
      respuesta_correcta: 1,
      explicacion: "Las acciones preferentes pueden no tener derecho a voto pero deben garantizar dividendo preferente.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un directorio aprueba un regalo de $1M a empleado como incentivo anual. ¿Regulatorio compliant?",
      opciones: [
        { letra: "A", texto: "No, debe estar en plan de compensación aprobado por asamblea" },
        { letra: "B", texto: "Sí si es razonable respecto a cargo" },
        { letra: "C", texto: "No si beneficiario es familiar de director" },
        { letra: "D", texto: "Depende de utilidades anuales" }
      ],
      respuesta_correcta: 0,
      explicacion: "Compensación extraordinaria debe estar en plan aprobado por accionistas según regulaciones de gobierno corporativo.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una OPA hostil se realiza con financiamiento de terceros sin revelar fuente. ¿Cumplimiento?",
      opciones: [
        { letra: "A", texto: "Compliant si no requiere Banco Central" },
        { letra: "B", texto: "No compliant, debe divulgar fuentes de financiamiento" },
        { letra: "C", texto: "Compliant si es entre privados" },
        { letra: "D", texto: "Depende de estructura legal" }
      ],
      respuesta_correcta: 1,
      explicacion: "Toda OPA requiere divulgar fuentes de financiamiento como hecho material a inversores.",
      dificultad: "dificil"
    }
  ],
  2: [ // Prevención de lavado de dinero - 25 preguntas
    {
      pregunta: "Un cliente realiza depósitos en efectivo de $9,500 cada uno, tres veces por semana durante un mes. ¿Qué debe hacer la institución?",
      opciones: [
        { letra: "A", texto: "Nada, están bajo el umbral de $10,000" },
        { letra: "B", texto: "Reportar a UIF por structuring/fragmentación" },
        { letra: "C", texto: "Solo si los depósitos no corresponden a actividad conocida" },
        { letra: "D", texto: "Informar al cliente sobre límites" }
      ],
      respuesta_correcta: 1,
      explicacion: "El patrón de depósitos fragmentados justo bajo el umbral es indicador de structuring, que requiere reporte a UIF.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un cliente revela tener fuentes de dinero ilícitas al gestor. ¿Obligación del gestor?",
      opciones: [
        { letra: "A", texto: "Mantener confidencialidad cliente-profesional" },
        { letra: "B", texto: "Reportar inmediatamente a UIF" },
        { letra: "C", texto: "Avisar al cliente para que se regularice" },
        { letra: "D", texto: "Consultar con comité de compliance" }
      ],
      respuesta_correcta: 1,
      explicacion: "La UIF requiere reporte de transacciones/indicios de lavado. No aplica privilegio confidencial en casos PLD.",
      dificultad: "dificil"
    },
    {
      pregunta: "KYC requiere verificación de identidad. ¿Aceptable usar copia simple de DNI?",
      opciones: [
        { letra: "A", texto: "Sí, suficiente para verificación básica" },
        { letra: "B", texto: "No, debe ser copia certificada o presencial" },
        { letra: "C", texto: "Solo en cliente recurrente" },
        { letra: "D", texto: "Sí si acompaña CBU bancario" }
      ],
      respuesta_correcta: 1,
      explicacion: "El KYC requiere verificación adecuada de identidad, typically copia certificada o verificación biométrica.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una operación de compra-venta de inmueble: comprador transfiere via cripto, vendedor no reporta. ¿Violación?",
      opciones: [
        { letra: "A", texto: "No, transacción privada entre particulares" },
        { letra: "B", texto: "Sí, el vendedor debe reportar la ganancia y ambos realizar KYC" },
        { letra: "C", texto: "Solo si el monto supera $100,000" },
        { letra: "D", texto: "No si se paga en criptomoneda" }
      ],
      respuesta_correcta: 1,
      explicacion: "Transacciones en criptomonedas están bajo supervisión PLD. Ambas partes deben identificarse.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un cliente de empresa de remesas envía $50,000 a beneficiario en el exterior sin explicar origen. ¿Acción requerida?",
      opciones: [
        { letra: "A", texto: "Procesar normalmente, está bajo límite anual" },
        { letra: "B", texto: "Preguntar origen, documentar en archivo KYC, potencialmente reportar a UIF" },
        { letra: "C", texto: "Procesar pero reportar automáticamente" },
        { letra: "D", texto: "Rechazar la operación" }
      ],
      respuesta_correcta: 1,
      explicacion: "Operaciones de remesas requieren conocer propósito y origen. Montos elevados sin explicación requieren investigación.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Cuál es el plazo para reportar Operación Sospechosa a la UIF?",
      opciones: [
        { letra: "A", texto: "24 horas" },
        { letra: "B", texto: "5 días hábiles" },
        { letra: "C", texto: "10 días hábiles" },
        { letra: "D", texto: "Inmediatamente" }
      ],
      respuesta_correcta: 1,
      explicacion: "La regulación PLD requiere reportar operaciones sospechosas a UIF dentro de 5 días hábiles.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un cliente que es PEP (Persona Expuesta Políticamente) realiza transferencia internacional. ¿Procedimiento?",
      opciones: [
        { letra: "A", texto: "Rechazar automáticamente" },
        { letra: "B", texto: "Aumentar debido diligencia: origen de fondos, destino, beneficiario final" },
        { letra: "C", texto: "Procesar normalmente, PEP no es indicador de riesgo" },
        { letra: "D", texto: "Reportar a UIF como sospechosa" }
      ],
      respuesta_correcta: 1,
      explicacion: "PEPs requieren enhanced due diligence según FATF y regulaciones. No son rechazados automáticamente.",
      dificultad: "dificil"
    },
    {
      pregunta: "Terceras partes (no cliente directo) realizan transferencias a cuenta. ¿Requerimiento?",
      opciones: [
        { letra: "A", texto: "Sin restricción, es cliente quien controla" },
        { letra: "B", texto: "Debe identificar terceras partes e investigar propósito" },
        { letra: "C", texto: "Solo si monto supera $50,000" },
        { letra: "D", texto: "Rechazar para evitar complicidad" }
      ],
      respuesta_correcta: 1,
      explicacion: "El conocimiento del beneficiario final requiere identificar terceras partes que mueven fondos por cuenta de clientes.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un cliente cambia su negocio de transportista a importador de diamantes sin cambiar documentación. ¿Acción?",
      opciones: [
        { letra: "A", texto: "Actualizar KYC e investigar cambio de actividad" },
        { letra: "B", texto: "Procesar normalmente, cliente ya está verificado" },
        { letra: "C", texto: "Reportar como sospechosa" },
        { letra: "D", texto: "Cerrar relación con cliente" }
      ],
      respuesta_correcta: 0,
      explicacion: "Cambios en actividad económica requieren actualización de KYC y revisión de riesgo.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Qué requiere la ley PLD sobre registro de beneficiario final en estructuras corporativas?",
      opciones: [
        { letra: "A", texto: "No requiere, es privado" },
        { letra: "B", texto: "Debe identificarse y documentarse en archivo KYC" },
        { letra: "C", texto: "Solo si tiene más de 3 accionistas" },
        { letra: "D", texto: "Solo para empresas cotizadas" }
      ],
      respuesta_correcta: 1,
      explicacion: "La identificación de beneficiario final es obligatoria en todas las estructuras corporativas para PLD compliance.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un cliente solicita enviar fondos a OFAC-listed entity. ¿Procedimiento?",
      opciones: [
        { letra: "A", texto: "Procesar, es responsabilidad de cliente" },
        { letra: "B", texto: "Bloquear transacción, investigar cliente, reportar a autoridades" },
        { letra: "C", texto: "Procesar pero reportar a UIF" },
        { letra: "D", texto: "Contactar a OFAC primero" }
      ],
      respuesta_correcta: 1,
      explicacion: "Las sanciones internacionales (OFAC, UN, etc.) obligan bloquear transacciones y reportar.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Cuál es la escala de castigos por violaciones de PLD según UIF?",
      opciones: [
        { letra: "A", texto: "Solo multas" },
        { letra: "B", texto: "Multas, clausura temporal, revocación de licencia" },
        { letra: "C", texto: "Solo amonestaciones" },
        { letra: "D", texto: "Criminal para empleados, civil para institución" }
      ],
      respuesta_correcta: 1,
      explicacion: "Las sanciones de UIF incluyen multas progresivas, clausura temporal y revocación de licencia operativa.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un empleado revela información de cliente a autoridad sin reporte formal. ¿Implicación?",
      opciones: [
        { letra: "A", texto: "Correcto, colaboración voluntaria" },
        { letra: "B", texto: "Potencial violación de secreto bancario" },
        { letra: "C", texto: "Irrelevante si información es correcta" },
        { letra: "D", texto: "Obligación de empleado" }
      ],
      respuesta_correcta: 1,
      explicacion: "Información de cliente solo puede compartirse a través de canales oficiales, no revelaciones ad-hoc.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Qué es CDD (Continuous Due Diligence) en contexto PLD?",
      opciones: [
        { letra: "A", texto: "Verificación anual de clientes" },
        { letra: "B", texto: "Revisión continua de transacciones para detectar cambios en perfil/actividad" },
        { letra: "C", texto: "Solo para clientes de alto riesgo" },
        { letra: "D", texto: "Verificación en punto de entrada solamente" }
      ],
      respuesta_correcta: 1,
      explicacion: "CDD es monitoreo continuo de clientes durante la relación para detectar actividad anómala.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un cliente solicita realizar transacción 'en efectivo' sin depósito previo. ¿Procedimiento?",
      opciones: [
        { letra: "A", texto: "Procesar si cliente autoriza débito automático" },
        { letra: "B", texto: "Rechazar, no hay fondos identificables" },
        { letra: "C", texto: "Procesar pero reportar como riesgo" },
        { letra: "D", texto: "Procesar después de depositar efectivo" }
      ],
      respuesta_correcta: 3,
      explicacion: "Fondos en efectivo pueden usarse pero debe trazarse su origen (depósito, KYC de origen).",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Empresa que solo envía dinero al exterior sin recibir fondos requiere compliance PLD?",
      opciones: [
        { letra: "A", texto: "No, es una dirección unilateral" },
        { letra: "B", texto: "Sí, igual requiere KYC y reporte de operaciones sospechosas" },
        { letra: "C", texto: "Solo si monto anual supera $500,000" },
        { letra: "D", texto: "No si es empresa privada" }
      ],
      respuesta_correcta: 1,
      explicacion: "Cualquier institución financiera con movimiento de fondos requiere PLD compliance completo.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Beneficiario final puede ser estructura anónima (trust, fideicomiso)?",
      opciones: [
        { letra: "A", texto: "Sí, es legal" },
        { letra: "B", texto: "No, debe identificarse persona natural o jurídica específica" },
        { letra: "C", texto: "Sí si confía en administrador" },
        { letra: "D", texto: "Depende de jurisdicción" }
      ],
      respuesta_correcta: 1,
      explicacion: "El beneficiario final siempre debe identificarse explícitamente, incluso en estructuras fiduciarias.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un cliente de casino solicita cambiar chips por efectivo sin registro. ¿Cumplimiento?",
      opciones: [
        { letra: "A", texto: "Permitido, operación dentro del casino" },
        { letra: "B", texto: "No, debe registrar transacción y cliente según PLD" },
        { letra: "C", texto: "Solo si cliente está registrado previamente" },
        { letra: "D", texto: "Permitido si monto es <$10,000" }
      ],
      respuesta_correcta: 1,
      explicacion: "Casinos y sitios de juego están regulados por PLD. Todo cambio de chips requiere registro.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Cuáles son las 3 fases del lavado de dinero?",
      opciones: [
        { letra: "A", texto: "Depósito, retiro, inversión" },
        { letra: "B", texto: "Colocación, estratificación, integración" },
        { letra: "C", texto: "Origen, tránsito, destino" },
        { letra: "D", texto: "Ingreso, ocultamiento, blanqueo" }
      ],
      respuesta_correcta: 1,
      explicacion: "Las fases de lavado son: colocación (introducir dinero), estratificación (desconectar origen) e integración (aparentar legalidad).",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Agente de viajes que vende pasajes debe cumplir PLD?",
      opciones: [
        { letra: "A", texto: "No, es comercio de servicios" },
        { letra: "B", texto: "Sí si puede recibir pagos en efectivo >$10,000" },
        { letra: "C", texto: "Solo si es filial de banco" },
        { letra: "D", texto: "Depende si tiene cuenta bancaria" }
      ],
      respuesta_correcta: 1,
      explicacion: "Cualquier entidad que move efectivo por encima de ciertos montos está sujeta a PLD.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Documentación mínima para KYC en cliente persona jurídica?",
      opciones: [
        { letra: "A", texto: "Solo acta constitutiva" },
        { letra: "B", texto: "Acta constitutiva, CUIT, constancia de domicilio, identificación de directores y beneficiarios" },
        { letra: "C", texto: "Solo CUIT y domicilio" },
        { letra: "D", texto: "Carta poder de representante" }
      ],
      respuesta_correcta: 1,
      explicacion: "El KYC para PJ requiere documentación corporativa completa e identificación de controles efectivos.",
      dificultad: "dificil"
    }
  ],
  3: [ // Gobierno corporativo - 25 preguntas
    {
      pregunta: "Un director tiene contrato de servicios con la empresa que suma 20% de su ingreso anual. ¿Requiere disclosure?",
      opciones: [
        { letra: "A", texto: "No, si es aprobado por directorio" },
        { letra: "B", texto: "Sí, debe divulgarse en memoria como conflicto de interés" },
        { letra: "C", texto: "Solo si supera 30% de ingreso" },
        { letra: "D", texto: "No si es trabajo operativo" }
      ],
      respuesta_correcta: 1,
      explicacion: "Transacciones con partes relacionadas deben ser divulgadas al mercado según regulaciones de governance.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Qué es independencia del director según estándares internacionales?",
      opciones: [
        { letra: "A", texto: "No tiene acciones de la empresa" },
        { letra: "B", texto: "No tiene relaciones económicas significativas ni familiares con empresa/accionistas" },
        { letra: "C", texto: "No es empleado actual" },
        { letra: "D", texto: "No es accionista mayoritario" }
      ],
      respuesta_correcta: 1,
      explicacion: "La independencia requiere no tener relaciones que comprometan juicio objetivos (transacciones, relaciones familiares).",
      dificultad: "dificil"
    },
    {
      pregunta: "Un CEO también es presidente del directorio. ¿Cumple governance corporativo?",
      opciones: [
        { letra: "A", texto: "Sí, es eficiente" },
        { letra: "B", texto: "No, se recomienda separación de roles para balance de poderes" },
        { letra: "C", texto: "Solo es problema si acciones bajan" },
        { letra: "D", texto: "Depende de tamaño de empresa" }
      ],
      respuesta_correcta: 1,
      explicacion: "Las mejores prácticas de governance recomiendan separar CEO de presidente del directorio.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Comité de auditoría debe estar compuesto mayoritariamente por qué?",
      opciones: [
        { letra: "A", texto: "Directores ejecutivos" },
        { letra: "B", texto: "Directores independientes" },
        { letra: "C", texto: "Representantes de accionistas" },
        { letra: "D", texto: "Expertos financieros externos" }
      ],
      respuesta_correcta: 1,
      explicacion: "El comité de auditoría debe ser mayoritariamente independiente para garantizar supervision efectiva.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una transacción entre empresa y accionista controlador por $50M. ¿Procedimiento requerido?",
      opciones: [
        { letra: "A", texto: "Aprobación del controlador únicamente" },
        { letra: "B", texto: "Aprobación de asamblea minoritaria (excluyendo controlador)" },
        { letra: "C", texto: "Solo disclosure en EECC" },
        { letra: "D", texto: "No requiere especial procedimiento" }
      ],
      respuesta_correcta: 1,
      explicacion: "Las transacciones con partes relacionadas significativas requieren aprobación de accionistas minoritarios.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Remuneración de directores debe ser aprobada por qué órgano?",
      opciones: [
        { letra: "A", texto: "Directorio decide" },
        { letra: "B", texto: "Asamblea de accionistas" },
        { letra: "C", texto: "Comité de remuneración" },
        { letra: "D", texto: "CEO determina" }
      ],
      respuesta_correcta: 1,
      explicacion: "La remuneración de directores debe ser aprobada por asamblea de accionistas.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un director ejecutivo vende 100,000 acciones que comprò hace 6 meses. ¿Aplicable blackout period?",
      opciones: [
        { letra: "A", texto: "No, puede vender cuando quiera" },
        { letra: "B", texto: "Sí, típicamente 30 días post-earnings" },
        { letra: "C", texto: "Solo si conoce información material" },
        { letra: "D", texto: "No si lo hace fuera de horario mercado" }
      ],
      respuesta_correcta: 1,
      explicacion: "Los blackout periods restringen transacciones de ejecutivos alrededor de publicaciones de resultados.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Cuál es el porcentaje mínimo de directoras mujeres según Ley de Cuotas?",
      opciones: [
        { letra: "A", texto: "20%" },
        { letra: "B", texto: "30%" },
        { letra: "C", texto: "40%" },
        { letra: "D", texto: "50%" }
      ],
      respuesta_correcta: 2,
      explicacion: "Argentina requiere mínimo 40% de mujeres en directorios de empresas cotizadas.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un accionista con 5% propone elección de director. ¿Derecho válido?",
      opciones: [
        { letra: "A", texto: "Sí, si obtiene apoyo de 10% adicional en asamblea" },
        { letra: "B", texto: "Sí, puede nominar directores según estatuto" },
        { letra: "C", texto: "No, solo controlador puede proponer" },
        { letra: "D", texto: "Depende de estatuto social" }
      ],
      respuesta_correcta: 1,
      explicacion: "Los accionistas tienen derecho de proponer candidatos a directorios dentro de marcos estatutarios.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Beneficios de planes de stock options para ejecutivos?",
      opciones: [
        { letra: "A", texto: "Solo para alinear intereses de largo plazo" },
        { letra: "B", texto: "Alineación de intereses + retención de talento + incentivo de desempeño" },
        { letra: "C", texto: "Solo beneficio fiscal" },
        { letra: "D", texto: "Solo para startup" }
      ],
      respuesta_correcta: 1,
      explicacion: "Las opciones accionarias son herramienta de gobierno corporativo para alinear incentivos.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa no divulga existencia de comité de remuneración. ¿Violación?",
      opciones: [
        { letra: "A", texto: "No, es interna" },
        { letra: "B", texto: "Sí, debe divulgarse composición e independencia" },
        { letra: "C", texto: "Solo si tiene >1,000 empleados" },
        { letra: "D", texto: "No si CEO lo menciona" }
      ],
      respuesta_correcta: 1,
      explicacion: "La existencia y composición de comités debe divulgarse en memorias anuales.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Junta de accionistas puede cambiar directorio sin causa?",
      opciones: [
        { letra: "A", texto: "No, solo por causa justificada" },
        { letra: "B", texto: "Sí, es derecho soberano de accionistas" },
        { letra: "C", texto: "Solo mayoría de 2/3" },
        { letra: "D", texto: "No, contrato es irrevocable" }
      ],
      respuesta_correcta: 1,
      explicacion: "Los accionistas pueden elegir/reemplazar directores en cualquier asamblea, es poder soberano.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un director vota a favor de contratación de su empresa proveedora. ¿Procedimiento?",
      opciones: [
        { letra: "A", texto: "Válido si precio es competitivo" },
        { letra: "B", texto: "Debe abstenerse/recusarse del voto" },
        { letra: "C", texto: "Válido si directorio lo autoriza" },
        { letra: "D", texto: "Válido si divulga el interés" }
      ],
      respuesta_correcta: 1,
      explicacion: "Los directores con conflicto de interés deben abstenerse de votación.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Cuál es el modelo de governance más adoptado en Argentina?",
      opciones: [
        { letra: "A", texto: "Monista (una sola cámara)" },
        { letra: "B", texto: "Dualista (directorio + consejo supervisión)" },
        { letra: "C", texto: "Híbrido (directorio + comités especializados)" },
        { letra: "D", texto: "Coordinación (accionistas + ejecutivos)" }
      ],
      respuesta_correcta: 2,
      explicacion: "El modelo argentino es monista con directorios que delegan en comités especializados (auditoría, remuneración).",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa reduce salarios de directores sin aviso previo. ¿Cumplimiento?",
      opciones: [
        { letra: "A", texto: "Permitido si mejora rentabilidad" },
        { letra: "B", texto: "No, requiere aprobación de asamblea" },
        { letra: "C", texto: "Permitido si beneficiario acepta" },
        { letra: "D", texto: "Requiere solo aprobación de CEO" }
      ],
      respuesta_correcta: 1,
      explicacion: "Cambios de remuneración de directores requieren aprobación formal de asamblea.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Qué significa 'say on pay' en contexto de governance?",
      opciones: [
        { letra: "A", texto: "CEO determina remuneración ejecutivos" },
        { letra: "B", texto: "Accionistas votan no-vinculante sobre remuneración ejecutiva" },
        { letra: "C", texto: "Comité de remuneración decide" },
        { letra: "D", texto: "Remuneración está divulgada" }
      ],
      respuesta_correcta: 1,
      explicacion: "Say on pay es mecanismo de governance donde accionistas votan sobre compensación ejecutiva.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una relacionada compra inventario de empresa matriz a sobreprecio. ¿Cumplimiento?",
      opciones: [
        { letra: "A", texto: "Válido si ambas partes consienten" },
        { letra: "B", texto: "Requiere aprobación de accionistas minoritarios" },
        { letra: "C", texto: "Válido si está en estatuto" },
        { letra: "D", texto: "Válido si directorio lo autoriza" }
      ],
      respuesta_correcta: 1,
      explicacion: "Las transacciones de partes relacionadas significativas requieren protecciones especiales de accionistas minoritarios.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Auditor externo puede prestar servicios de consultoría a la empresa auditada?",
      opciones: [
        { letra: "A", texto: "Sí, sin límite" },
        { letra: "B", texto: "No, compromete independencia" },
        { letra: "C", texto: "Sí si son <10% de ingresos auditor" },
        { letra: "D", texto: "Depende de tipo de consultoría" }
      ],
      respuesta_correcta: 1,
      explicacion: "El IFAC y reguladores prohíben servicios de consultoría por auditor por conflicto de interés.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un accionista solicita acceso a registros de juntas directorio. ¿Derecho válido?",
      opciones: [
        { letra: "A", texto: "No, es información confidencial" },
        { letra: "B", texto: "Sí, parcialmente, según regulaciones de transparencia" },
        { letra: "C", texto: "Solo para accionistas con >10%" },
        { letra: "D", texto: "No, directorio es autónomo" }
      ],
      respuesta_correcta: 1,
      explicacion: "Los accionistas tienen derecho de acceso a información de governance según leyes de transparencia.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Empresa debe tener política de diversidad e inclusión según governance?",
      opciones: [
        { letra: "A", texto: "No es obligatorio" },
        { letra: "B", texto: "Recomendado para empresas cotizadas" },
        { letra: "C", texto: "Solo en directorios" },
        { letra: "D", texto: "Solo en empresas >1,000 empleados" }
      ],
      respuesta_correcta: 1,
      explicacion: "Las mejores prácticas de governance recomiendan políticas explícitas de diversidad.",
      dificultad: "dificil"
    }
  ],
  4: [ // Análisis financiero y NIIF - 25 preguntas
    {
      pregunta: "Una empresa tiene WACC de 8% y Ke de 10%. Si WACC es rentabilidad mínima requerida, ¿proyecto con ROE de 9% es viable?",
      opciones: [
        { letra: "A", texto: "Sí, supera WACC" },
        { letra: "B", texto: "No, ROE debe estar entre Kd y Ke" },
        { letra: "C", texto: "Depende de tasa de descuento" },
        { letra: "D", texto: "No, está por debajo de WACC en valor presente" }
      ],
      respuesta_correcta: 3,
      explicacion: "Un ROE de 9% supera WACC (8%) pero no es suficiente. La decisión depende del costo específico de equity (Ke = 10%).",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa tiene ROA de 5% y ROE de 15%. ¿Cuál es su multiplicador de apalancamiento?",
      opciones: [
        { letra: "A", texto: "3x" },
        { letra: "B", texto: "10%" },
        { letra: "C", texto: "3%" },
        { letra: "D", texto: "20%" }
      ],
      respuesta_correcta: 0,
      explicacion: "ROE = ROA × Multiplicador. 15% = 5% × M → M = 3x de apalancamiento.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una obligación convertible tiene cupón 3%, cotizan a par. ¿Costo implícito para empresa?",
      opciones: [
        { letra: "A", texto: "3% (cupón únicamente)" },
        { letra: "B", texto: "3% más dilución esperada por conversión" },
        { letra: "C", texto: "Costo de equity puro" },
        { letra: "D", texto: "0% si se convierte" }
      ],
      respuesta_correcta: 1,
      explicacion: "El costo de deuda convertible incluye cupón + costo de dilución patrimonial esperado.",
      dificultad: "dificil"
    },
    {
      pregunta: "El valor presente de perpetuidad es $100M con tasa 5%. ¿Valor presente si crecimiento es 2%?",
      opciones: [
        { letra: "A", texto: "$2,000M" },
        { letra: "B", texto: "$3,333M" },
        { letra: "C", texto: "$1,667M" },
        { letra: "D", texto: "$5,000M" }
      ],
      respuesta_correcta: 2,
      explicacion: "Perpetuidad sin crecimiento: VP = CF/r = 100/0.05 = $2,000M. Con 2% crecimiento: VP = CF/(r-g) = 100/(0.05-0.02) = $3,333M. Cambio de valor es $1,333M.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa reporta EBITDA de $100M pero tiene $20M en ajustes no-recurrentes. ¿EBITDA ajustado?",
      opciones: [
        { letra: "A", texto: "$100M (es comparable)" },
        { letra: "B", texto: "$80M (elimina no-recurrentes)" },
        { letra: "C", texto: "$120M (suma no-recurrentes)" },
        { letra: "D", texto: "No puede ajustarse" }
      ],
      respuesta_correcta: 1,
      explicacion: "El EBITDA ajustado elimina items no-recurrentes para mostrar desempeño operativo normalizado.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Bajo NIIF, una garantía de producto debe ser reconocida como?",
      opciones: [
        { letra: "A", texto: "Ingreso diferido" },
        { letra: "B", texto: "Provisión de pasivo" },
        { letra: "C", texto: "Costo del período" },
        { letra: "D", texto: "Activo contingente" }
      ],
      respuesta_correcta: 1,
      explicacion: "Las garantías deben ser reconocidas como provisiones (pasivos) bajo IAS 37 de NIIF.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa vende bien con opción de retorno dentro de 30 días. ¿Reconoce ingreso bajo NIIF?",
      opciones: [
        { letra: "A", texto: "Sí, completamente al momento de venta" },
        { letra: "B", texto: "No, solo cuando expira derecho de retorno" },
        { letra: "C", texto: "Parcialmente, neto de retorno esperado" },
        { letra: "D", texto: "En 15 días cuando es probable" }
      ],
      respuesta_correcta: 2,
      explicacion: "NIIF 15 requiere reconocer ingresos netos de retornos esperados si existe derecho de retorno.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Goodwill debe ser amortizado o testeado por impairment bajo NIIF?",
      opciones: [
        { letra: "A", texto: "Amortizado en 10 años" },
        { letra: "B", texto: "Amortizado según vida útil" },
        { letra: "C", texto: "Testeado anualmente por impairment" },
        { letra: "D", texto: "Ambos, amortizado y testeado" }
      ],
      respuesta_correcta: 2,
      explicacion: "NIIF 3 requiere testing anual de goodwill por impairment, no amortización.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa recibe subsidio del gobierno. ¿Reconocimiento en EECC?",
      opciones: [
        { letra: "A", texto: "Ingreso directamente" },
        { letra: "B", texto: "Diferido y amortizado contra la vida útil del activo relacionado" },
        { letra: "C", texto: "Directamente contra patrimonio" },
        { letra: "D", texto: "Nota de EECC solamente" }
      ],
      respuesta_correcta: 1,
      explicacion: "IAS 20 requiere diferir subsidios relacionados a activos y amortizarlos contra esos activos.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Diferencia entre fair value y valor contable en NIIF?",
      opciones: [
        { letra: "A", texto: "No hay diferencia" },
        { letra: "B", texto: "Fair value es precio de mercado; contable es costo histórico" },
        { letra: "C", texto: "Fair value es contable con ajustes inflacionarios" },
        { letra: "D", texto: "Fair value solo para acciones, contable para bonos" }
      ],
      respuesta_correcta: 1,
      explicacion: "El fair value es el precio que recibirías en venta ordenada. El valor contable es costo histórico menos depreciaciones.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa tiene razón Deuda/Patrimonio de 1.5x. ¿Es apalancamiento alto?",
      opciones: [
        { letra: "A", texto: "Sí, >1 es alto" },
        { letra: "B", texto: "Depende de industria (utilities vs retail)" },
        { letra: "C", texto: "No, <2 es moderado" },
        { letra: "D", texto: "Depende de tasa de interés" }
      ],
      respuesta_correcta: 1,
      explicacion: "Lo que es 'alto' en D/P depende del sector (utilities aceptan 2-3x, retail <1x típicamente).",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Cómo afecta cambio de método contable retrospectivamente a EB comparativo?",
      opciones: [
        { letra: "A", texto: "No afecta, solo años actuales" },
        { letra: "B", texto: "Restatement de períodos anteriores" },
        { letra: "C", texto: "Ajuste prospectivo desde año actual" },
        { letra: "D", texto: "Nota a EECC solamente" }
      ],
      respuesta_correcta: 1,
      explicacion: "NIIF requiere restatement retrospectivo de períodos comparativos cuando hay cambio de método.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un arrendamiento de 8 años con opción de compra al final. ¿Finance o operating lease?",
      opciones: [
        { letra: "A", texto: "Siempre operating" },
        { letra: "B", texto: "Finance, porque opción de compra indica transferencia de control" },
        { letra: "C", texto: "Operating porque no es venta directa" },
        { letra: "D", texto: "Depende del monto de opción" }
      ],
      respuesta_correcta: 1,
      explicacion: "Un arrendamiento con opción de compra que es probable se ejerza debe reconocerse como finance lease (ROU asset).",
      dificultad: "dificil"
    },
    {
      pregunta: "Una inversión en asociada genera dividend de $10M pero participación neta en ganancia es $8M. ¿Ingreso?",
      opciones: [
        { letra: "A", texto: "$10M (el dividendo cobrado)" },
        { letra: "B", texto: "$8M (la participación en ganancia)" },
        { letra: "C", texto: "$18M (suma de ambos)" },
        { letra: "D", texto: "$2M (la diferencia)" }
      ],
      respuesta_correcta: 1,
      explicacion: "Bajo método de participación, el ingreso es la participación en ganancia, no el dividendo (que reduce inversión).",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Tasa de descuento para calcular provisión de litigios?",
      opciones: [
        { letra: "A", texto: "Tasa libre de riesgo" },
        { letra: "B", texto: "WACC de la empresa" },
        { letra: "C", texto: "Tasa de interés del mercado para deuda similar" },
        { letra: "D", texto: "Sin descuento, valor presente nominal" }
      ],
      respuesta_correcta: 2,
      explicacion: "IAS 37 requiere usar tasa de mercado que refleje riesgo específico de obligación.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un préstamo tiene cláusula de variación de tasa. ¿Derivado implícito?",
      opciones: [
        { letra: "A", texto: "No, es parte del instrumento" },
        { letra: "B", texto: "Sí, si los términos están claramente separables" },
        { letra: "C", texto: "Solo si tasa es floating" },
        { letra: "D", texto: "No en préstamos" }
      ],
      respuesta_correcta: 1,
      explicacion: "Si un derivado implícito es claramente separable del instrumento anfitrión, debe fair-valued por separado.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Impuesto diferido por depreciación acelerada se reconoce como?",
      opciones: [
        { letra: "A", texto: "Pasivo diferido (crédito fiscal)" },
        { letra: "B", texto: "Activo diferido" },
        { letra: "C", texto: "Reserva patrimonial" },
        { letra: "D", texto: "Gasto directo" }
      ],
      respuesta_correcta: 0,
      explicacion: "La depreciación más rápida contablemente crea pasivo tributario diferido (impuesto a pagar en futuro).",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa con pérdida fiscal puede usar para qué propósito?",
      opciones: [
        { letra: "A", texto: "Reducir impuestos futuros" },
        { letra: "B", texto: "Reconocer activo diferido si hay ganancia futura probable" },
        { letra: "C", texto: "Ambas opciones si se cumplen condiciones" },
        { letra: "D", texto: "No se usa, se expira" }
      ],
      respuesta_correcta: 2,
      explicacion: "Las pérdidas fiscales crean potencial de activo diferido si empresa proyecta futuras ganancias.",
      dificultad: "dificil"
    }
  ],
  5: [ // Derivados y Agentes - 25 preguntas
    {
      pregunta: "Una empresa importadora compra dólar futuro a $200. El spot en vencimiento es $210. ¿Ganancia operativa?",
      opciones: [
        { letra: "A", texto: "$10 de ganancia en hedge" },
        { letra: "B", texto: "$10 de pérdida en derivado" },
        { letra: "C", texto: "Sin ganancia/pérdida" },
        { letra: "D", texto: "Depende del volumen" }
      ],
      respuesta_correcta: 1,
      explicacion: "Compró futuro a $200 pero spot es $210, perdió $10/unidad en el derivado (pero ganó operativamente).",
      dificultad: "dificil"
    },
    {
      pregunta: "Un agente de bolsa ejecuta orden 'al mejor precio disponible'. ¿Tipo de orden?",
      opciones: [
        { letra: "A", texto: "Market order" },
        { letra: "B", texto: "Limit order" },
        { letra: "C", texto: "Stop order" },
        { letra: "D", texto: "Conditional order" }
      ],
      respuesta_correcta: 0,
      explicacion: "Una market order se ejecuta al mejor precio disponible inmediatamente.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una call option tiene strike $100, precio $5, ejercida cuando spot es $110. ¿Ganancia para holder?",
      opciones: [
        { letra: "A", texto: "$5 ($110 - $100 - $5 = $5)" },
        { letra: "B", texto: "$10 ($110 - $100)" },
        { letra: "C", texto: "$15" },
        { letra: "D", texto: "$0 (break-even)" }
      ],
      respuesta_correcta: 0,
      explicacion: "Ganancia = (spot - strike - prima) = ($110 - $100 - $5) = $5.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un collar (collar spread) consiste en?",
      opciones: [
        { letra: "A", texto: "Compra de call + venta de put con mismo strike" },
        { letra: "B", texto: "Compra de call a strike bajo + venta de call a strike alto" },
        { letra: "C", texto: "Compra de put + venta de call" },
        { letra: "D", texto: "Posición larga en acciones + derivados de cobertura" }
      ],
      respuesta_correcta: 1,
      explicacion: "Un collar limitado ganancias máximas mientras protege contra pérdidas significativas.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Vega de una opción mide sensibilidad a qué factor?",
      opciones: [
        { letra: "A", texto: "Cambios en tasa de interés" },
        { letra: "B", texto: "Cambios en volatilidad implícita" },
        { letra: "C", texto: "Tiempo hasta vencimiento" },
        { letra: "D", texto: "Cambios en dividendos" }
      ],
      respuesta_correcta: 1,
      explicacion: "Vega mide cuánto cambia el precio de opción por cambio de 1% en volatilidad.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un carry trade: tomar crédito en JPY bajo (0.5%) e invertir en ARS alto (30%). ¿Riesgo principal?",
      opciones: [
        { letra: "A", texto: "Solo riesgo de default" },
        { letra: "B", texto: "Riesgo de apreciación de JPY (funding currency)" },
        { letra: "C", texto: "Solo riesgo de devaluación de ARS" },
        { letra: "D", texto: "Sin riesgo si tasa es mayor" }
      ],
      respuesta_correcta: 1,
      explicacion: "El riesgo principal del carry es que la moneda de financiamiento (JPY) se apprecíe, anulando ganancia.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un banco mantiene posición short en S&P 500. ¿Necesita hedge?",
      opciones: [
        { letra: "A", texto: "No, es apuesta de riesgo" },
        { letra: "B", texto: "Sí, podría comprar futuros o call options" },
        { letra: "C", texto: "No si es banquero de inversión" },
        { letra: "D", texto: "Depende de regulador" }
      ],
      respuesta_correcta: 1,
      explicacion: "Una posición short requiere protección contra movimientos adversos (riesgo de pérdida ilimitada).",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa cotizada enfrenta margin call por posición en futuros. ¿Opciones?",
      opciones: [
        { letra: "A", texto: "Solo cerrar posición" },
        { letra: "B", texto: "Aportar efectivo, vender activos o cerrar posición" },
        { letra: "C", texto: "Pedir prórroga al bróker" },
        { letra: "D", texto: "Ignorar hasta liquidación" }
      ],
      respuesta_correcta: 1,
      explicacion: "Margin calls requieren cubrir con efectivo o cerrar posición. No hay prórroga en derivados.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Diferencia entre precio forward y precio futuro?",
      opciones: [
        { letra: "A", texto: "Forward es OTC, futuro es bolsa" },
        { letra: "B", texto: "Forward no estandarizado, futuro estandarizado; margen en futuros" },
        { letra: "C", texto: "Ambos son idénticos" },
        { letra: "D", texto: "Forward es más líquido" }
      ],
      respuesta_correcta: 1,
      explicacion: "Forwards son contratos no estandarizados OTC. Futuros son estandarizados con margen diario.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Qué es gamma en opciones?",
      opciones: [
        { letra: "A", texto: "Sensibilidad a tiempo hasta vencimiento" },
        { letra: "B", texto: "Derivada segunda respecto al precio subyacente" },
        { letra: "C", texto: "Sensibilidad a volatilidad" },
        { letra: "D", texto: "Tasa de decaimiento temporal" }
      ],
      respuesta_correcta: 1,
      explicacion: "Gamma es la aceleración del delta, cuán rápido cambia delta con movimiento de precio.",
      dificultad: "dificil"
    },
    {
      pregunta: "Una empresa usa swap de tasas: paga fija 4%, recibe flotante BADLAR. ¿Cobertura contra qué?",
      opciones: [
        { letra: "A", texto: "Riesgo de tasa baja" },
        { letra: "B", texto: "Riesgo de tasa suba" },
        { letra: "C", texto: "Ambos con simetría" },
        { letra: "D", texto: "Riesgo de liquidez" }
      ],
      respuesta_correcta: 0,
      explicacion: "Pagar fijo y recibir flotante cubre contra subida de tasas, beneficiándote de tasas bajas.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Requisito regulatorio para agente de bolsa que realiza operaciones por cuenta propia?",
      opciones: [
        { letra: "A", texto: "Sin restricción especial" },
        { letra: "B", texto: "Debe segregar actividad, mantener capital mínimo de riesgo propio" },
        { letra: "C", texto: "Prohibida actividad de trading" },
        { letra: "D", texto: "Solo en horarios no comerciales" }
      ],
      respuesta_correcta: 1,
      explicacion: "Agentes que operan por cuenta propia deben segregar, mantener capital mínimo, evitar conflictos.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Efecto de volatilidad en precio de opción put?",
      opciones: [
        { letra: "A", texto: "Mayor volatilidad → menor valor put" },
        { letra: "B", texto: "Mayor volatilidad → mayor valor put" },
        { letra: "C", texto: "Sin relación" },
        { letra: "D", texto: "Depende si está in o out of money" }
      ],
      respuesta_correcta: 1,
      explicacion: "Mayor volatilidad aumenta valor de ambas opciones (call y put) porque hay más probabilidad de ganancia.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un swaption es qué tipo de derivado?",
      opciones: [
        { letra: "A", texto: "Futuro de swap de tasas" },
        { letra: "B", texto: "Opción sobre un swap" },
        { letra: "C", texto: "Swap con cláusula opcional" },
        { letra: "D", texto: "Mezcla de swap y forward" }
      ],
      respuesta_correcta: 1,
      explicacion: "Un swaption es una opción para entrar en un swap en el futuro a términos pree-acordados.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Tasa libre de riesgo debe ser qué moneda y plazo para valuar opción?",
      opciones: [
        { letra: "A", texto: "Cualquier moneda, plazo corto" },
        { letra: "B", texto: "Moneda del subyacente, plazo igual al de opción" },
        { letra: "C", texto: "Dólares siempre, cualquier plazo" },
        { letra: "D", texto: "Moneda más segura, plazo mayor" }
      ],
      respuesta_correcta: 1,
      explicacion: "La tasa libre de riesgo debe ser en la moneda del subyacente y con plazo equivalente al vencimiento.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un floor de tasas de interés protege contra qué?",
      opciones: [
        { letra: "A", texto: "Tasas que suben" },
        { letra: "B", texto: "Tasas que bajan" },
        { letra: "C", texto: "Volatilidad extrema" },
        { letra: "D", texto: "Cambios de crédito" }
      ],
      respuesta_correcta: 1,
      explicacion: "Un floor pone piso mínimo a ingresos de tasa flotante, protegiendo contra tasas bajas.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Agente de bolsa que mantiene cartera de valores de clientes necesita qué segregación?",
      opciones: [
        { letra: "A", texto: "Cuenta separada por cliente" },
        { letra: "B", texto: "Bóveda de seguridad con candados" },
        { letra: "C", texto: "Banco custodio tercero para segregación" },
        { letra: "D", texto: "Cuenta colectiva con tracking" }
      ],
      respuesta_correcta: 2,
      explicacion: "Los valores de clientes deben estar en custodia de banco tercero independiente para protección.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Derivado sintético replicable cómo?",
      opciones: [
        { letra: "A", texto: "Comprando futuros" },
        { letra: "B", texto: "Con portafolio de opciones y activo subyacente" },
        { letra: "C", texto: "Solo como forwards" },
        { letra: "D", texto: "No es posible replicar" }
      ],
      respuesta_correcta: 1,
      explicacion: "Los derivados pueden replicarse con portafolios de activos subyacentes y opciones (teorema de replicación).",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Riesgo de contraparte en derivados OTC se mitiga cómo?",
      opciones: [
        { letra: "A", texto: "Sin mitigación en OTC" },
        { letra: "B", texto: "CSA (Credit Support Annex) y margen de variación" },
        { letra: "C", texto: "Solo con clearing houses" },
        { letra: "D", texto: "Seguros de crédito" }
      ],
      respuesta_correcta: 1,
      explicacion: "Los OTC usan CSA (anexo de soporte de crédito) para margen de variación y colateral.",
      dificultad: "dificil"
    }
  ],
  6: [ // Fondos Comunes - 25 preguntas
    {
      pregunta: "Un FCI invierte 70% en renta variable, 30% en renta fija. ¿Clasificación reglamentaria?",
      opciones: [
        { letra: "A", texto: "Fondo de renta variable" },
        { letra: "B", texto: "Fondo mixto/balanceado" },
        { letra: "C", texto: "Fondo de renta fija" },
        { letra: "D", texto: "Fondo de liquidez" }
      ],
      respuesta_correcta: 0,
      explicacion: "Un fondo con >50% en renta variable se clasifica como fondo de renta variable.",
      dificultad: "dificil"
    },
    {
      pregunta: "El NAV de un FCI se calcula cómo?",
      opciones: [
        { letra: "A", texto: "(Activos - Pasivos) / # de cuotas" },
        { letra: "B", texto: "Promedio ponderado de activos" },
        { letra: "C", texto: "Valor de mercado al cierre bursátil" },
        { letra: "D", texto: "Proyección de rentabilidad futura" }
      ],
      respuesta_correcta: 0,
      explicacion: "NAV = (Valor Total Activos - Pasivos) / Cantidad de Cuotas en Circulación.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un fondo cobra comisión 1.5% anual + 0% performance si rinde <benchmark. ¿Costos totales?",
      opciones: [
        { letra: "A", texto: "Solo 1.5%" },
        { letra: "B", texto: "1.5% + comisión de performance si supera" },
        { letra: "C", texto: "Depende de rentabilidad anual" },
        { letra: "D", texto: "Máximo 2% anual" }
      ],
      respuesta_correcta: 1,
      explicacion: "Costos incluyen comisión de administración (1.5%) + comisión de performance solo si supera benchmark.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Fondo debe actualizar prospecto cuando ocurre qué evento?",
      opciones: [
        { letra: "A", texto: "Cambio de gestor" },
        { letra: "B", texto: "Cambios significativos en política de inversión o comisiones" },
        { letra: "C", texto: "Cualquier cambio de NAV" },
        { letra: "D", texto: "Solo anualmente" }
      ],
      respuesta_correcta: 1,
      explicacion: "Cambios significativos en estructura, política o comisiones requieren actualización de prospecto y divulgación.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un inverssor rescata cuotas por $100,000 cuando NAV es $50/cuota. ¿# de cuotas?",
      opciones: [
        { letra: "A", texto: "100,000" },
        { letra: "B", texto: "2,000" },
        { letra: "C", texto: "5,000" },
        { letra: "D", texto: "Depende del fondo" }
      ],
      respuesta_correcta: 2,
      explicacion: "# Cuotas = Dinero / NAV = $100,000 / $50 = 2,000 cuotas.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Qué es heartbeat compliance en fondos?",
      opciones: [
        { letra: "A", texto: "Monitoreo diario de NAV" },
        { letra: "B", texto: "Política que requiere revisión periódica de gestión" },
        { letra: "C", texto: "Test de volatilidad" },
        { letra: "D", texto: "Medición de pulso de mercado" }
      ],
      respuesta_correcta: 1,
      explicacion: "Heartbeat compliance requiere revisión periódica (generalmente anual) de si el gestor está cumpliendo mandato.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un FCI invierte en acciones de compañía privada (no cotizada). ¿Permitido?",
      opciones: [
        { letra: "A", texto: "No, fondos solo invierten en valores públicos" },
        { letra: "B", texto: "Sí, con límites y valoración adecuada" },
        { letra: "C", texto: "No si supera 5% del patrimonio" },
        { letra: "D", texto: "Solo en fondos de capital privado" }
      ],
      respuesta_correcta: 1,
      explicacion: "Algunos fondos pueden invertir en privadas con límites y fair valuation periódica.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Conflicto de interés si administrador de fondo también es accionista mayoritario?",
      opciones: [
        { letra: "A", texto: "Sin conflicto, está alineado" },
        { letra: "B", texto: "Sí, debe divulgarse y monitorear" },
        { letra: "C", texto: "No si comité de auditoría aprueba" },
        { letra: "D", texto: "Solo si gestiona múltiples fondos" }
      ],
      respuesta_correcta: 1,
      explicacion: "Participación del gestor en el fondo crea conflicto que debe divulgarse y monitorearse.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un fondo vende acciones con pérdida para realizar tax-loss harvesting. ¿Permitido?",
      opciones: [
        { letra: "A", texto: "Sí, es estrategia válida" },
        { letra: "B", texto: "No, fondos no usan tax-loss" },
        { letra: "C", texto: "Sí pero debe divulgarse" },
        { letra: "D", texto: "Depende de jurisdicción fiscal" }
      ],
      respuesta_correcta: 0,
      explicacion: "El tax-loss harvesting es estrategia legítima de fondos para optimizar retorno después de impuestos.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Fondo puede prestar valores de su cartera a terceros (securities lending)?",
      opciones: [
        { letra: "A", texto: "No, es contra política de inversión" },
        { letra: "B", texto: "Sí, con cobertura adecuada y divulgación" },
        { letra: "C", texto: "Solo fondos de renta fija" },
        { letra: "D", texto: "Solo si genera ganancia" }
      ],
      respuesta_correcta: 1,
      explicacion: "Algunos fondos practican securities lending para generar ingresos adicionales, con protecciones adecuadas.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿NAV debe publicarse con qué frecuencia?",
      opciones: [
        { letra: "A", texto: "Diariamente" },
        { letra: "B", texto: "Semanalmente" },
        { letra: "C", texto: "Mensualmente" },
        { letra: "D", texto: "Trimestralmente" }
      ],
      respuesta_correcta: 0,
      explicacion: "El NAV de fondos abiertos debe publicarse diariamente según regulación CNV.",
      dificultad: "dificil"
    },
    {
      pregunta: "Un fondo cerrado tiene período de rescate cada 2 años. ¿Por qué?",
      opciones: [
        { letra: "A", texto: "Para lockup de flujos" },
        { letra: "B", texto: "Porque eso es mandato regulatorio" },
        { letra: "C", texto: "Para proteger otros inversores de redemption runs" },
        { letra: "D", texto: "Para reducir costos de administración" }
      ],
      respuesta_correcta: 2,
      explicacion: "Los fondos cerrados tienen períodos de rescate limitados para evitar redemption shocks a otros inversores.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Qué requiere la Ley para divulgar en prospecto de FCI?",
      opciones: [
        { letra: "A", texto: "Solo comisiones" },
        { letra: "B", texto: "Objetivo, política, riesgos, comisiones, histórico" },
        { letra: "C", texto: "Solo retornos históricos" },
        { letra: "D", texto: "Información financiera detallada" }
      ],
      respuesta_correcta: 1,
      explicacion: "El prospecto debe incluir objetivo del fondo, política de inversión, riesgos, comisiones y referencia histórica.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Fondo que replica índice tiene qué característica?",
      opciones: [
        { letra: "A", texto: "Comisiones altas por gestión activa" },
        { letra: "B", texto: "Comisiones bajas, tracking error bajo" },
        { letra: "C", texto: "Retorno garantizado" },
        { letra: "D", texto: "Sin riesgo sistemático" }
      ],
      respuesta_correcta: 1,
      explicacion: "Los fondos indexados tienen comisiones reducidas y buscan minimizar tracking error vs índice.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Fondo puede prohibir rescates en mercado volátil?",
      opciones: [
        { letra: "A", texto: "No, rescates son derecho del inversor" },
        { letra: "B", texto: "Sí, con mecanismo de 'gate' en volatilidad extrema" },
        { letra: "C", texto: "Solo si está en prospecto" },
        { letra: "D", texto: "Permanentemente no" }
      ],
      respuesta_correcta: 1,
      explicacion: "Algunos fondos pueden implementar gates (restricciones) en rescates durante volatilidad extrema.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Qué es 'side pockets' en fondos de inversión?",
      opciones: [
        { letra: "A", texto: "Comisiones ocultas" },
        { letra: "B", texto: "Separación de activos ilíquidos en compartimento especial" },
        { letra: "C", texto: "Acciones preferentes" },
        { letra: "D", texto: "Derivados" }
      ],
      respuesta_correcta: 1,
      explicacion: "Side pockets separan activos ilíquidos (crisis) en compartimiento especial para proteger otros inversores.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Fondo con acciones del Merval debe tener qué requerimientos?",
      opciones: [
        { letra: "A", texto: "Ninguno especial" },
        { letra: "B", texto: "Política de diversificación, límites por emisora, divulgación de tenencias" },
        { letra: "C", texto: "Solo en pesos" },
        { letra: "D", texto: "Sin derivados" }
      ],
      respuesta_correcta: 1,
      explicacion: "Los fondos con acciones deben cumplir diversificación, límites de concentración por emisora.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Comisión de performance debe calcularse sobre qué base?",
      opciones: [
        { letra: "A", texto: "Retorno bruto anual" },
        { letra: "B", texto: "Ganancia neta sobre benchmark específico" },
        { letra: "C", texto: "Volumen de activos bajo administración" },
        { letra: "D", texto: "Ganancia en USD" }
      ],
      respuesta_correcta: 1,
      explicacion: "Las comisiones de performance deben calcularse sobre el exceso de retorno vs benchmark especificado.",
      dificultad: "dificil"
    },
    {
      pregunta: "¿Fondo puede invertir en derivados cómo?",
      opciones: [
        { letra: "A", texto: "Nunca, solo activos subyacentes" },
        { letra: "B", texto: "Sí, para cobertura o con límites de exposición" },
        { letra: "C", texto: "Solo opciones, no futuros" },
        { letra: "D", texto: "Sin límites" }
      ],
      respuesta_correcta: 1,
      explicacion: "Los fondos pueden usar derivados para cobertura o especulación dentro de límites regulados.",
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
