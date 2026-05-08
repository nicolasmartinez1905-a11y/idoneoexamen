# 📋 GUÍA DE SETUP - SOIDONEO v2

## 1️⃣ Configuración Inicial

### Paso 1: Variables de Entorno

1. Copia `.env.example` a `.env.local`:
```bash
cp .env.example .env.local
```

2. Obtén tus credenciales de Supabase:
   - Ve a https://supabase.com/dashboard
   - Crea un nuevo proyecto o usa uno existente
   - En **Settings → API**, copia:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - En **Settings → Database**, copia:
     - `SUPABASE_SERVICE_ROLE_KEY` (guardar solo localmente)

3. Pega los valores en `.env.local`

### Paso 2: Crear Schema en Supabase

1. Ve a **SQL Editor** en Supabase Dashboard
2. Crea una nueva query
3. Copia el SQL de inicialización de `PLAN.md` (sección "Database Schema")
4. Ejecuta todas las queries

## 2️⃣ API Routes - Estado Actual

Todos los API routes están creados con mock data y TODOs:

✅ **Auth Routes**
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/logout` - Cerrar sesión

✅ **User Routes**
- `GET /api/user/profile` - Obtener perfil
- `PUT /api/user/profile` - Actualizar perfil
- `GET /api/user/progress` - Progreso de módulos
- `GET /api/user/heatmap` - Actividad (últimas 12 semanas)

✅ **Simulacro Routes**
- `POST /api/simulacro/start` - Iniciar simulacro
- `POST /api/simulacro/[id]/submit` - Guardar resultado

✅ **Ranking Routes**
- `GET /api/ranking/top` - Top 10 usuarios

✅ **Flashcard Routes**
- `GET /api/flashcards/due` - Flashcards pendientes
- `POST /api/flashcards/[id]/rate` - Guardar dificultad

## 3️⃣ Hooks Disponibles

### useAuth()
```typescript
import { useAuth } from '@/hooks/useAuth'

const { user, isLoading, isAuthenticated, error } = useAuth()
```

### useUser()
```typescript
import { useUser } from '@/hooks/useUser'

const { user, isLoading, error } = useUser()
// user.xp_total, user.racha_actual, etc.
```

## 4️⃣ Middleware de Autenticación

El middleware automáticamente:
- ✅ Protege `/app/*` - redirige a login
- ✅ Redirige autenticados fuera de `/auth`
- ✅ Sincroniza sesión cliente/servidor

## 5️⃣ Próximos Pasos

### 1. Setup Supabase (10 min)
1. Crear proyecto en https://supabase.com
2. Copiar NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY
3. Agregar a `.env.local`
4. Ejecutar SQL schema en Supabase

### 2. Conectar Formularios (1-2 horas)
1. Actualizar `app/auth/login/page.tsx` para llamar `/api/auth/login`
2. Actualizar `app/auth/register/page.tsx` para llamar `/api/auth/register`
3. Testear flujo completo

### 3. Reemplazar Mock Data (2-3 horas)
1. Descomentar TODOs en cada API route
2. Conectar a Supabase en lugar de mock
3. Testear cada endpoint

## 🚀 Deploy a Vercel

1. `git add .` && `git commit` && `git push`
2. Conecta repo a Vercel
3. Agrega env vars en Vercel dashboard
4. Deploy automático

## 📚 Referencia Rápida

```bash
# Dev server
npm run dev

# URLs locales
http://localhost:3000              # Landing
http://localhost:3000/auth/login   # Login
http://localhost:3000/auth/register # Register
http://localhost:3000/app          # Dashboard (requiere auth)

# Build para producción
npm run build

# Test de API routes
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456",...}'
```

