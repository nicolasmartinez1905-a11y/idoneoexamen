#!/usr/bin/env python3
import json
import os
from supabase import create_client, Client

# Questions database by module based on official CNV IDONEO 2025 curriculum
QUESTIONS_DATA = {
    1: [  # Marco normativo
        {
            "pregunta": "¿Cuál es la función principal de la Comisión Nacional de Valores (CNV)?",
            "opciones": [
                {"letra": "A", "texto": "Emitir billetes y monedas", "correcta": False},
                {"letra": "B", "texto": "Supervisar y regular el mercado de valores", "correcta": True},
                {"letra": "C", "texto": "Administrar las pensiones", "correcta": False},
                {"letra": "D", "texto": "Controlar el comercio exterior", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "La CNV es el organismo regulador del mercado de valores en Argentina, encargado de supervisar a emisoras, agentes y operaciones.",
            "dificultad": "facil"
        },
        {
            "pregunta": "¿Qué es una Oferta Pública de Acciones (OPA)?",
            "opciones": [
                {"letra": "A", "texto": "Una oferta de depósitos bancarios", "correcta": False},
                {"letra": "B", "texto": "Una oferta pública de compra de acciones de una empresa", "correcta": True},
                {"letra": "C", "texto": "Una autorización para operar en bolsa", "correcta": False},
                {"letra": "D", "texto": "Un tipo de bono del gobierno", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "La OPA es un mecanismo regulado por la CNV para la compra de paquetes significativos de acciones que cotizan en bolsa.",
            "dificultad": "media"
        },
        {
            "pregunta": "¿Cuál es la ley que rige el mercado de valores en Argentina?",
            "opciones": [
                {"letra": "A", "texto": "Ley 26.190", "correcta": False},
                {"letra": "B", "texto": "Ley 26.831", "correcta": True},
                {"letra": "C", "texto": "Ley 27.043", "correcta": False},
                {"letra": "D", "texto": "Ley 23.928", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "La Ley 26.831 de Mercado de Valores es la norma fundamental que regula todas las operaciones del mercado de valores argentino.",
            "dificultad": "facil"
        },
        {
            "pregunta": "¿Qué son los 'insiders' en el contexto de la regulación de valores?",
            "opciones": [
                {"letra": "A", "texto": "Personas con información privilegiada de la empresa", "correcta": True},
                {"letra": "B", "texto": "Empleados de la bolsa de comercio", "correcta": False},
                {"letra": "C", "texto": "Inversores extranjeros", "correcta": False},
                {"letra": "D", "texto": "Corredores de bolsa", "correcta": False}
            ],
            "respuesta_correcta": 0,
            "explicacion": "Los insiders son personas que poseen información material no pública sobre una empresa, cuyo uso para operar está prohibido.",
            "dificultad": "media"
        },
        {
            "pregunta": "¿Cuál es el objetivo principal de la transparencia en el mercado de valores?",
            "opciones": [
                {"letra": "A", "texto": "Proteger a los inversores mediante divulgación de información", "correcta": True},
                {"letra": "B", "texto": "Aumentar los precios de las acciones", "correcta": False},
                {"letra": "C", "texto": "Reducir los impuestos", "correcta": False},
                {"letra": "D", "texto": "Controlar la inflación", "correcta": False}
            ],
            "respuesta_correcta": 0,
            "explicacion": "La transparencia permite que los inversores tomen decisiones informadas basadas en información completa y veraz.",
            "dificultad": "facil"
        }
    ],
    2: [  # Prevención de lavado de activos
        {
            "pregunta": "¿Qué significa PLD en el contexto financiero?",
            "opciones": [
                {"letra": "A", "texto": "Política de Liquidez Dinámica", "correcta": False},
                {"letra": "B", "texto": "Prevención de Lavado de Dinero", "correcta": True},
                {"letra": "C", "texto": "Programa de Límites de Deuda", "correcta": False},
                {"letra": "D", "texto": "Procedimiento Legal de Depósitos", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "PLD (Prevención de Lavado de Dinero) es el conjunto de medidas para combatir el blanqueo de dinero y financiamiento del terrorismo.",
            "dificultad": "facil"
        },
        {
            "pregunta": "¿Cuáles son las tres fases del lavado de dinero?",
            "opciones": [
                {"letra": "A", "texto": "Depósito, Retiro, Inversión", "correcta": False},
                {"letra": "B", "texto": "Colocación, Estratificación, Integración", "correcta": True},
                {"letra": "C", "texto": "Origen, Transferencia, Destino", "correcta": False},
                {"letra": "D", "texto": "Ingreso, Proceso, Salida", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "Las tres fases son: colocación (entrada del dinero), estratificación (confusión de origen) e integración (reinversión aparentemente legítima).",
            "dificultad": "media"
        },
        {
            "pregunta": "¿Qué es Know Your Customer (KYC)?",
            "opciones": [
                {"letra": "A", "texto": "Un software de análisis financiero", "correcta": False},
                {"letra": "B", "texto": "El deber de identificar y verificar clientes", "correcta": True},
                {"letra": "C", "texto": "Un tipo de cuenta bancaria", "correcta": False},
                {"letra": "D", "texto": "Una estrategia de inversión", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "KYC es el proceso obligatorio de identificación, verificación y análisis de riesgo de los clientes.",
            "dificultad": "facil"
        },
        {
            "pregunta": "¿Quién es responsable de reportar operaciones sospechosas?",
            "opciones": [
                {"letra": "A", "texto": "Solo el banco central", "correcta": False},
                {"letra": "B", "texto": "Las entidades financieras y sus empleados", "correcta": True},
                {"letra": "C", "texto": "Solo el gobierno", "correcta": False},
                {"letra": "D", "texto": "Los inversores privados", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "Las instituciones financieras y sus empleados tienen la obligación legal de reportar transacciones sospechosas a la UIF.",
            "dificultad": "media"
        },
        {
            "pregunta": "¿Cuál es el monto a partir del cual debe reportarse una transacción en efectivo?",
            "opciones": [
                {"letra": "A", "texto": "$10.000", "correcta": False},
                {"letra": "B", "texto": "$50.000", "correcta": False},
                {"letra": "C", "texto": "$100.000 o equivalente en moneda extranjera", "correcta": True},
                {"letra": "D", "texto": "$500.000", "correcta": False}
            ],
            "respuesta_correcta": 2,
            "explicacion": "Las operaciones en efectivo iguales o superiores a $100.000 deben ser reportadas según regulaciones de PLD.",
            "dificultad": "media"
        }
    ],
    3: [  # Transparencia y gobierno corporativo
        {
            "pregunta": "¿Qué es el Gobierno Corporativo?",
            "opciones": [
                {"letra": "A", "texto": "El sistema de control del estado sobre empresas", "correcta": False},
                {"letra": "B", "texto": "El conjunto de normas que regulan la dirección y el control de una empresa", "correcta": True},
                {"letra": "C", "texto": "La estructura organizacional de la administración pública", "correcta": False},
                {"letra": "D", "texto": "Un tipo de impuesto corporativo", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "El gobierno corporativo establece las reglas y procesos para la toma de decisiones y control en las empresas.",
            "dificultad": "facil"
        },
        {
            "pregunta": "¿Cuál es la función principal de un Directorio?",
            "opciones": [
                {"letra": "A", "texto": "Ejecutar operaciones diarias", "correcta": False},
                {"letra": "B", "texto": "Representar y administrar la sociedad", "correcta": True},
                {"letra": "C", "texto": "Contratar empleados", "correcta": False},
                {"letra": "D", "texto": "Fijar precios de productos", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "El Directorio es responsable de la representación legal y administración general de la empresa.",
            "dificultad": "facil"
        },
        {
            "pregunta": "¿Qué son los stakeholders en una empresa?",
            "opciones": [
                {"letra": "A", "texto": "Solo los accionistas mayoritarios", "correcta": False},
                {"letra": "B", "texto": "Todos los grupos interesados en la empresa (accionistas, empleados, acreedores, clientes, etc.)", "correcta": True},
                {"letra": "C", "texto": "Los directores ejecutivos", "correcta": False},
                {"letra": "D", "texto": "Los reguladores del mercado", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "Los stakeholders incluyen a todos los que tienen interés en la empresa: accionistas, empleados, proveedores, clientes y comunidad.",
            "dificultad": "media"
        },
        {
            "pregunta": "¿Qué es Disclosure (Divulgación)?",
            "opciones": [
                {"letra": "A", "texto": "Un sistema de descuentos", "correcta": False},
                {"letra": "B", "texto": "La revelación oportuna de información material relevante", "correcta": True},
                {"letra": "C", "texto": "Un tipo de autorización", "correcta": False},
                {"letra": "D", "texto": "Un acuerdo entre competidores", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "El disclosure es la obligación de revelar información material que afecta el valor de los valores y decisiones de los inversores.",
            "dificultad": "media"
        },
        {
            "pregunta": "¿Cuál es el objetivo de los códigos de ética corporativa?",
            "opciones": [
                {"letra": "A", "texto": "Reducir salarios", "correcta": False},
                {"letra": "B", "texto": "Establecer principios y valores de conducta en la empresa", "correcta": True},
                {"letra": "C", "texto": "Eliminar competencia", "correcta": False},
                {"letra": "D", "texto": "Aumentar precios", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "Los códigos de ética establecen estándares de comportamiento ético y profesional para todos los empleados.",
            "dificultad": "facil"
        }
    ],
    4: [  # Análisis, contabilidad, NIIF
        {
            "pregunta": "¿Qué son las NIIF?",
            "opciones": [
                {"letra": "A", "texto": "Normas Internacionales de Información Financiera", "correcta": True},
                {"letra": "B", "texto": "Normas Internas de Fondos Financieros", "correcta": False},
                {"letra": "C", "texto": "Nuevas Instituciones de Intermediación Financiera", "correcta": False},
                {"letra": "D", "texto": "Normas de Inversión en Fondos de Fondos", "correcta": False}
            ],
            "respuesta_correcta": 0,
            "explicacion": "Las NIIF son estándares internacionales que establecen cómo deben registrarse y presentarse los estados financieros.",
            "dificultad": "facil"
        },
        {
            "pregunta": "¿Cuál es el objetivo principal del análisis fundamental?",
            "opciones": [
                {"letra": "A", "texto": "Identificar patrones de precios pasados", "correcta": False},
                {"letra": "B", "texto": "Evaluar el valor intrínseco de una empresa", "correcta": True},
                {"letra": "C", "texto": "Predecir movimientos del mercado a corto plazo", "correcta": False},
                {"letra": "D", "texto": "Determinar estrategias de marketing", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "El análisis fundamental examina estados financieros, información económica y perspectivas para determinar el valor real de una empresa.",
            "dificultad": "media"
        },
        {
            "pregunta": "¿Qué indica una razón de Deuda/Patrimonio elevada?",
            "opciones": [
                {"letra": "A", "texto": "La empresa está en excelente situación financiera", "correcta": False},
                {"letra": "B", "texto": "La empresa tiene mucho apalancamiento y mayor riesgo", "correcta": True},
                {"letra": "C", "texto": "La empresa genera mucha ganancia", "correcta": False},
                {"letra": "D", "texto": "La empresa tiene liquidez excelente", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "Una razón D/P elevada significa que la empresa utiliza más deuda que capital propio, aumentando el riesgo financiero.",
            "dificultad": "media"
        },
        {
            "pregunta": "¿Qué es Renta Fija?",
            "opciones": [
                {"letra": "A", "texto": "Acciones que no varían de precio", "correcta": False},
                {"letra": "B", "texto": "Instrumentos que pagan intereses periódicos predeterminados", "correcta": True},
                {"letra": "C", "texto": "Derivados con vencimiento fijo", "correcta": False},
                {"letra": "D", "texto": "Inversiones garantizadas por el gobierno", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "La renta fija incluye bonos, obligaciones y otros valores que generan flujos de caja predeterminados.",
            "dificultad": "facil"
        },
        {
            "pregunta": "¿Cuál es la característica principal de la Renta Variable?",
            "opciones": [
                {"letra": "A", "texto": "Retornos garantizados", "correcta": False},
                {"letra": "B", "texto": "Pagos fijos de intereses", "correcta": False},
                {"letra": "C", "texto": "Los retornos dependen del desempeño de la empresa", "correcta": True},
                {"letra": "D", "texto": "Vencimiento fijo establecido", "correcta": False}
            ],
            "respuesta_correcta": 2,
            "explicacion": "En renta variable, los retornos (ganancias o pérdidas) dependen de cambios en el precio y dividendos, principalmente acciones.",
            "dificultad": "facil"
        }
    ],
    5: [  # Agentes, instrumentos, operaciones, derivados
        {
            "pregunta": "¿Qué es un Agente de Bolsa?",
            "opciones": [
                {"letra": "A", "texto": "Una persona que negocia para sí misma", "correcta": False},
                {"letra": "B", "texto": "Un intermediario autorizado para ejecutar operaciones en bolsa por cuenta de terceros", "correcta": True},
                {"letra": "C", "texto": "Un empleado del banco central", "correcta": False},
                {"letra": "D", "texto": "Un regulador de mercado", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "El agente de bolsa es un intermediario autorizado por la CNV que ejecuta operaciones de compra y venta de valores.",
            "dificultad": "facil"
        },
        {
            "pregunta": "¿Qué es un derivado financiero?",
            "opciones": [
                {"letra": "A", "texto": "Un tipo de acción", "correcta": False},
                {"letra": "B", "texto": "Un instrumento cuyo valor depende de otro activo subyacente", "correcta": True},
                {"letra": "C", "texto": "Un bono del gobierno", "correcta": False},
                {"letra": "D", "texto": "Un depósito bancario", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "Los derivados (futuros, opciones, swaps) son contratos cuyo valor se deriva del movimiento de un activo subyacente.",
            "dificultad": "media"
        },
        {
            "pregunta": "¿Qué es una opción de compra (Call)?",
            "opciones": [
                {"letra": "A", "texto": "El derecho de vender a un precio fijo", "correcta": False},
                {"letra": "B", "texto": "El derecho de comprar a un precio fijo en el futuro", "correcta": True},
                {"letra": "C", "texto": "La obligación de vender", "correcta": False},
                {"letra": "D", "texto": "Un tipo de depósito", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "Una call option es el derecho (no obligación) de comprar un activo a un precio predeterminado antes de una fecha específica.",
            "dificultad": "media"
        },
        {
            "pregunta": "¿Cuál es el objetivo principal de los futuros?",
            "opciones": [
                {"letra": "A", "texto": "Especular sobre precios futuros", "correcta": False},
                {"letra": "B", "texto": "Cobertura y especulación de riesgos", "correcta": True},
                {"letra": "C", "texto": "Ahorrar dinero", "correcta": False},
                {"letra": "D", "texto": "Evitar impuestos", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "Los futuros permiten tanto hedging (cobertura de riesgos) como especulación sobre movimientos de precios.",
            "dificultad": "media"
        },
        {
            "pregunta": "¿Qué es el apalancamiento en operaciones de bolsa?",
            "opciones": [
                {"letra": "A", "texto": "Usar capital propio para invertir más de lo que se posee", "correcta": True},
                {"letra": "B", "texto": "Una estrategia de diversificación", "correcta": False},
                {"letra": "C", "texto": "Un tipo de impuesto", "correcta": False},
                {"letra": "D", "texto": "Una auditoría financiera", "correcta": False}
            ],
            "respuesta_correcta": 0,
            "explicacion": "El apalancamiento permite invertir más dinero del que se posee usando crédito, amplificando ganancias y pérdidas.",
            "dificultad": "media"
        }
    ],
    6: [  # Fondos comunes de inversión
        {
            "pregunta": "¿Qué es un Fondo Común de Inversión (FCI)?",
            "opciones": [
                {"letra": "A", "texto": "Una empresa de seguros", "correcta": False},
                {"letra": "B", "texto": "Un conjunto de dinero de varios inversores administrado profesionalmente", "correcta": True},
                {"letra": "C", "texto": "Un banco comercial", "correcta": False},
                {"letra": "D", "texto": "Un depósito a plazo fijo", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "Un FCI es un instrumento de inversión colectiva donde múltiples inversores contribuyen capital que es administrado por un profesional.",
            "dificultad": "facil"
        },
        {
            "pregunta": "¿Cuál es el principal beneficio de invertir en Fondos Comunes?",
            "opciones": [
                {"letra": "A", "texto": "Obtener ganancias garantizadas", "correcta": False},
                {"letra": "B", "texto": "Diversificación y gestión profesional", "correcta": True},
                {"letra": "C", "texto": "No pagar impuestos", "correcta": False},
                {"letra": "D", "texto": "Acceso exclusivo a empresas privadas", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "Los fondos ofrecen diversificación inmediata y gestión por profesionales, reduciendo riesgo individual.",
            "dificultad": "facil"
        },
        {
            "pregunta": "¿Qué es el NAV (Net Asset Value)?",
            "opciones": [
                {"letra": "A", "texto": "El valor nominal de las acciones", "correcta": False},
                {"letra": "B", "texto": "El valor neto de la cuota/acción del fondo", "correcta": True},
                {"letra": "C", "texto": "El beneficio anual del fondo", "correcta": False},
                {"letra": "D", "texto": "El rendimiento mínimo garantizado", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "El NAV es el valor unitario de cada cuota del fondo, calculado como activos netos divididos por cantidad de cuotas.",
            "dificultad": "media"
        },
        {
            "pregunta": "¿Qué es un Fideicomiso?",
            "opciones": [
                {"letra": "A", "texto": "Un contrato entre dos personas físicas", "correcta": False},
                {"letra": "B", "texto": "Un contrato donde se transfiere propiedad para cumplir un fin específico", "correcta": True},
                {"letra": "C", "texto": "Un tipo de seguro", "correcta": False},
                {"letra": "D", "texto": "Una inversión en bolsa", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "El fideicomiso es un contrato donde la propiedad se transfiere a un fiduciario para administrarla según instrucciones específicas.",
            "dificultad": "media"
        },
        {
            "pregunta": "¿Cuál es la diferencia entre un Fondo de Renta Fija y uno de Renta Variable?",
            "opciones": [
                {"letra": "A", "texto": "Solo se diferencian en comisiones", "correcta": False},
                {"letra": "B", "texto": "El de RF invierte en bonos y el de RV en acciones, con diferentes perfiles de riesgo", "correcta": True},
                {"letra": "C", "texto": "No hay diferencia real", "correcta": False},
                {"letra": "D", "texto": "El de RV es siempre más rentable", "correcta": False}
            ],
            "respuesta_correcta": 1,
            "explicacion": "Los fondos de RF buscan ingresos estables con menor riesgo; los de RV buscan crecimiento con mayor volatilidad.",
            "dificultad": "media"
        }
    ]
}

def insert_questions():
    """Insert all questions into Supabase"""
    url = os.getenv("NEXT_PUBLIC_SUPABASE_URL")
    key = os.getenv("SUPABASE_SERVICE_ROLE_KEY")

    if not url or not key:
        print("Error: Missing Supabase credentials")
        return False

    client: Client = create_client(url, key)

    try:
        total = 0
        for module_id, questions in QUESTIONS_DATA.items():
            for q in questions:
                data = {
                    "module_id": module_id,
                    "pregunta": q["pregunta"],
                    "opciones": json.dumps([
                        {"letra": opt["letra"], "texto": opt["texto"]}
                        for opt in q["opciones"]
                    ]),
                    "respuesta_correcta": q["respuesta_correcta"],
                    "explicacion": q["explicacion"],
                    "dificultad": q.get("dificultad", "media")
                }

                response = client.table("questions").insert(data).execute()
                total += 1
                print(f"✓ Module {module_id}: {total} questions inserted")

        print(f"\n✅ Successfully inserted {total} questions!")
        return True

    except Exception as e:
        print(f"❌ Error inserting questions: {str(e)}")
        return False

if __name__ == "__main__":
    insert_questions()
