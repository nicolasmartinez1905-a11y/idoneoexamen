# 🚀 Setup Database - SOIDONEO v2

## Opción 1: Ejecución Automática (Recomendado)

### Paso 1: Obtener la Contraseña del Database

1. Abre: https://app.supabase.com/project/awoxzuczmeqakwppbgdme/settings/database
2. Busca **"Database Password"** en la sección
3. Haz clic en el icono 👁️ para revelar la contraseña
4. Cópiala (Ctrl+C)

### Paso 2: Ejecutar el Script Automático

**En PowerShell (Windows):**
```powershell
$env:SUPABASE_DB_PASSWORD="TU_CONTRASEÑA_AQUÍ"
node scripts/execute-schema.js
```

**En Command Prompt (Windows):**
```cmd
set SUPABASE_DB_PASSWORD=TU_CONTRASEÑA_AQUÍ
node scripts/execute-schema.js
```

**En macOS/Linux:**
```bash
export SUPABASE_DB_PASSWORD="TU_CONTRASEÑA_AQUÍ"
node scripts/execute-schema.js
```

---

## Opción 2: Ejecutar Manualmente en Supabase (Alternativa Rápida)

Si no encuentras la contraseña o prefieres hacerlo por el dashboard:

### Paso 1: Abre el SQL Editor
https://app.supabase.com/project/awoxzuczmeqakwppbgdme/sql/new

### Paso 2: Copia el SQL

Abre este archivo y copia TODO el contenido:
```
C:\Users\user\soidoneo-v2\scripts\schema-clean.sql
```

### Paso 3: Pega & Ejecuta

1. Pega en el editor SQL (Ctrl+V)
2. Haz clic en **"Run"** o presiona **Ctrl+Enter**
3. Espera a que aparezca el mensaje de éxito

---

## Verificación

Después de ejecutar (sea cual sea el método):

**Ve a:** https://app.supabase.com/project/awoxzuczmeqakwppbgdme/editor

Deberías ver estas 8 tablas:
- ✅ modules (5 rows)
- ✅ questions (2 rows)
- ✅ user_profiles
- ✅ flashcards
- ✅ flashcard_progress
- ✅ simulacro_results
- ✅ user_module_progress
- ✅ activity_log

---

## ¿Problemas?

**Error: "relation already exists"**
- Normal si ejecutas dos veces. Las clausulas `IF NOT EXISTS` lo previenen.

**Error: "permission denied"**
- Asegúrate de usar la contraseña del usuario `postgres`, no otra

**No veo las tablas**
- Actualiza el navegador (F5)
- Borra cache del navegador
- Verifica que estés en el schema `public`

---

## 📋 Archivos Necesarios

- `scripts/schema-clean.sql` - Schema limpio (sin errores)
- `scripts/execute-schema.js` - Script automático (requiere contraseña)
- `.env.local` - Credenciales Supabase (ya configurado)

---

## ⏭️ Próximos Pasos

Después del setup del database:

1. ✅ Setup database (ESTE PASO)
2. 🔜 FASE 2: Convertir CSS a Tailwind
3. 🔜 FASE 3: Componentes React
4. 🔜 FASE 4: API Routes
5. 🔜 FASE 5: Pantallas Frontend
6. 🔜 FASE 6: Auth Flow
7. 🔜 FASE 7: Seed Data
8. 🔜 FASE 8: Deploy Vercel

---

**¡Listo!** Ejecuta uno de los métodos arriba y luego verifica. 🚀
