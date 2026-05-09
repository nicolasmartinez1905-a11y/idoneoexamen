# 🧠 Sistema de Análisis Inteligente - SOIDONEO

## Descripción General

SOIDONEO incluye un **sistema de análisis inteligente** que automáticamente:
1. **Rastrea el desempeño** del usuario en cada pregunta
2. **Detecta puntos débiles** (temas donde necesita mejorar)
3. **Identifica fortalezas** (temas dominados)
4. **Genera recomendaciones personalizadas** basadas en el desempeño

---

## 📊 Tipos de Preguntas Soportadas

### 1. **Opción Múltiple** (Multiple Choice)
- 4 opciones (A, B, C, D)
- 1 respuesta correcta
- Explicación detallada

**Ejemplo:**
```
¿Cuál es la función principal de la CNV?
A) Emitir billetes
B) ✓ Supervisar el mercado de valores
C) Administrar pensiones
D) Controlar comercio exterior
```

### 2. **Verdadero o Falso** (V/F)
- 2 opciones: Verdadero o Falso
- Respuesta única
- Explicación educativa

**Ejemplo:**
```
"La CNV es el organismo regulador del mercado de valores"
✓ Verdadero

Explicación: La CNV es efectivamente el ente regulador...
```

### 3. **Próximamente: Completar**
- Llenar espacios en blanco
- Respuesta de texto libre
- Validación inteligente

---

## 🎯 Cómo Funciona el Análisis

### Flujo de Datos

```
Usuario responde pregunta
        ↓
    /api/question/respond
        ↓
    Guardar respuesta en user_question_performance
        ↓
    Recalcular análisis del módulo
        ↓
    Actualizar user_module_analysis
        ↓
    Generar recomendaciones automáticas
        ↓
    Dashboard muestra puntos débiles/fuertes
```

### Tablas de Base de Datos

#### `user_question_performance`
```
- user_id: ID del usuario
- question_id: ID de la pregunta
- es_correcta: true/false
- tiempo_segundos: cuánto tardó en responder
- intentos: cuántas veces intentó
- fecha_ultima_respuesta: timestamp
```

#### `user_module_analysis`
```
- user_id: ID del usuario
- module_id: ID del módulo
- porcentaje_acierto: 0-100
- puntuacion_fortaleza: 0-100 (qué tan fuerte)
- puntuacion_debilidad: 0-100 (qué tan débil)
- intentos_totales: número de intentos
- ultimo_intento: última fecha de estudio
```

#### `user_recommendations`
```
- user_id: ID del usuario
- module_id: ID del módulo a mejorar
- tipo_recomendacion: 'repaso_urgente', 'practica_adicional', 'profundizar'
- motivo: razón de la recomendación
- prioridad: 1-10 (urgencia)
- preguntas_recomendadas: JSON array con IDs de preguntas
```

---

## 📈 Sistema de Puntuación

### Cálculo de Porcentaje de Acierto
```
% Acierto = (Preguntas Correctas / Total Preguntas) × 100
```

### Niveles de Desempeño

| Porcentaje | Calificación | Puntuación Fortaleza | Puntuación Debilidad | Acción |
|------------|-------------|----------------------|----------------------|--------|
| ≥ 80% | Dominio | 100 | 0 | Profundizar |
| 60-79% | Bueno | 60 | 30 | Práctica regular |
| 40-59% | Bajo | 30 | 70 | Repaso urgente |
| < 40% | Crítico | 0 | 100 | ⚠️ Repaso inmediato |

---

## 🎓 Recomendaciones Automáticas

### Tipos de Recomendación

#### 1. **Repaso Urgente** (Prioridad 8-10)
- **Cuándo:** Porcentaje < 60%
- **Motivo:** "Desempeño bajo/crítico en este tema"
- **Acción:** Estudiar conceptos fundamentales
- **Preguntas:** Las más básicas del módulo

#### 2. **Práctica Adicional** (Prioridad 5-7)
- **Cuándo:** Porcentaje 60-79%
- **Motivo:** "Necesita práctica para consolidar"
- **Acción:** Hacer más ejercicios del tema
- **Preguntas:** Mix de básicas y medias

#### 3. **Profundizar** (Prioridad 1-3)
- **Cuándo:** Porcentaje ≥ 80%
- **Motivo:** "Buen dominio. Desafíos avanzados"
- **Acción:** Aprender temas relacionados
- **Preguntas:** Las más difíciles del módulo

---

## 📱 APIs del Sistema

### GET `/api/user/analysis`
Obtiene el análisis completo del usuario.

**Headers:**
```
Authorization: Bearer {jwt_token}
```

**Response:**
```json
{
  "resumen": {
    "porcentajeGlobal": 75,
    "preguntasCorrectas": 45,
    "totalPreguntas": 60,
    "modulosEstudiados": 5
  },
  "modulos": [
    {
      "module_id": 1,
      "porcentaje_acierto": 85,
      "puntuacion_fortaleza": 100,
      "puntuacion_debilidad": 0
    }
  ],
  "puntosDebiles": [
    {
      "module_id": 2,
      "porcentaje_acierto": 35,
      "modules": {
        "nombre": "Prevención de lavado"
      }
    }
  ],
  "puntosFuertes": [
    {
      "module_id": 1,
      "porcentaje_acierto": 85,
      "modules": {
        "nombre": "Marco normativo"
      }
    }
  ]
}
```

### POST `/api/question/respond`
Registra la respuesta a una pregunta.

**Body:**
```json
{
  "question_id": 1,
  "respuesta_usuario": 2,
  "es_correcta": true,
  "tiempo_segundos": 45
}
```

**Response:**
```json
{
  "success": true,
  "es_correcta": true,
  "analisisModulo": {
    "porcentajeAcierto": 75,
    "preguntasCorrectas": 15,
    "totalPreguntas": 20,
    "fortaleza": 60,
    "debilidad": 30
  }
}
```

### GET `/api/user/recommendations`
Obtiene recomendaciones personalizadas.

**Response:**
```json
{
  "recomendaciones": [
    {
      "module_id": 2,
      "tipo": "repaso_urgente",
      "motivo": "Desempeño crítico: 35%. Necesitas repaso inmediato.",
      "prioridad": 10,
      "preguntas_recomendadas": [5, 12, 18, 22, 31]
    }
  ],
  "total": 1
}
```

---

## 🎯 Dashboard de Análisis (`/app/analisis`)

El dashboard muestra:

1. **Resumen General**
   - Porcentaje de acierto global
   - Preguntas correctas/totales
   - Módulos estudiados

2. **Áreas para Mejorar** (Rojo)
   - Modules con < 60% acierto
   - Ordenados por debilidad
   - Botón para practicar

3. **Tus Fortalezas** (Verde)
   - Módulos con ≥ 80% acierto
   - Progreso y motivación
   - Sugerencia de profundizar

4. **Recomendaciones Personalizadas**
   - Ordenadas por prioridad
   - Con motivo específico
   - Enlace directo a práctica

---

## 💾 Estadísticas Rastreadas

Para cada usuario se rastrean:

- ✅ Total de preguntas respondidas
- ✅ Preguntas correctas por módulo
- ✅ Tiempo promedio de respuesta
- ✅ Número de intentos por pregunta
- ✅ Tendencias de desempeño
- ✅ Última fecha de estudio
- ✅ Progreso en el tiempo

---

## 🔧 Implementación Técnica

### Stack
- **Frontend:** React + TypeScript (Next.js)
- **Backend:** Next.js API Routes
- **Database:** Supabase (PostgreSQL)
- **Auth:** JWT (Supabase Auth)

### Índices de Performance
```sql
CREATE INDEX idx_user_question_perf ON user_question_performance(user_id, question_id);
CREATE INDEX idx_user_module_analysis ON user_module_analysis(user_id, module_id);
CREATE INDEX idx_user_recommendations ON user_recommendations(user_id, prioridad DESC);
```

---

## 📊 Casos de Uso

### Caso 1: Estudiante Principiante
1. Responde primeras preguntas de "Marco normativo"
2. Sistema registra 60% de acierto
3. Genera recomendación: "Práctica Adicional"
4. Sugiere 10 preguntas básicas para revisar
5. Dashboard muestra: "Necesitas más práctica en este tema"

### Caso 2: Estudiante Avanzado
1. Domina "Renta Fija" con 85% acierto
2. Sistema lo detecta como punto fuerte
3. Genera recomendación: "Profundizar"
4. Sugiere preguntas avanzadas y temas relacionados
5. Dashboard motiva: "¡Excelente desempeño! Mantén el ritmo"

### Caso 3: Análisis Multi-Módulo
1. Usuario estudia todos los 6 módulos
2. Sistema compara desempeño entre ellos
3. Identifica "Prevención de Lavado" como más débil (35%)
4. Prioridad máxima en recomendaciones
5. Propone plan personalizado de estudio

---

## 🚀 Características Futuras

- [ ] Simulación adaptativa (preguntas según nivel)
- [ ] Predicción de calificación final
- [ ] Análisis temporal (tendencias)
- [ ] Comparativa con otros estudiantes
- [ ] Notificaciones de áreas débiles
- [ ] Generación de planes de estudio personalizados
- [ ] Integración con IA para explicaciones adaptadas

---

## 📝 Notas

- El sistema se actualiza automáticamente con cada respuesta
- Las recomendaciones se generan en tiempo real
- Los análisis son personalizados por usuario
- Datos protegidos con RLS (Row Level Security)

