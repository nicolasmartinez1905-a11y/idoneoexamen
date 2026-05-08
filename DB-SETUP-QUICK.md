# 🚀 Quick Database Setup

## Para Usuarios Impacientes (3 minutos)

### Opción A: Interactivo (Recomendado)

```bash
npm run setup-db
```

Luego sigue las instrucciones. El script te pedirá la contraseña.

---

### Opción B: Manual (Si prefieres el dashboard)

1. Ve a: https://app.supabase.com/project/awoxzuczmeqakwppbgdme/sql/new
2. Abre: `scripts/schema-clean.sql`
3. Copia TODO el contenido
4. Pégalo en el SQL Editor
5. Haz clic en **Run**

---

## ¿Dónde Obtener la Contraseña del Database?

1. Abre: https://app.supabase.com/project/awoxzuczmeqakwppbgdme/settings/database
2. Bajo "**Database Password**", haz clic en el icono 👁️
3. Cópiala

---

## ✅ Verificación

Después, ve a:
https://app.supabase.com/project/awoxzuczmeqakwppbgdme/editor

Deberías ver 8 tablas con datos seeded (modules, questions).

---

## 🔄 Otros Scripts Útiles

```bash
# Ver estado del proyecto
npm run dev              # Inicia servidor local en http://localhost:3000

# Builds
npm run build            # Prepara para producción
npm start                # Ejecuta versión producción

# Linting
npm run lint             # Verifica errores de código
```

---

## 📚 Documentación Completa

- **Setup paso a paso:** `SETUP-DATABASE.md`
- **Plan de implementación:** Plan file en workspace
- **Schema de DB:** `scripts/schema-clean.sql`

---

## ¡Listo!

Ejecuta `npm run setup-db` y sigue los pasos. ¡En 2 minutos tu database está lista! 🚀
