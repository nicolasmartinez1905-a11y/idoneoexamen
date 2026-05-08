# 🚀 DEPLOY A VERCEL - GUÍA PASO A PASO

## PASO 1: Crear Repositorio en GitHub

### Opción A: Desde GitHub Web
1. Ve a https://github.com/new
2. Repository name: `soidoneo-v2`
3. Description: `Platform de preparación para exámenes de certificación financiera`
4. Selecciona **Public** o **Private** (recomendado Private para MVP)
5. ✅ Click en "Create repository"
6. **NO** inicialices con README (ya lo tenemos)

### Opción B: Desde Command Line
```bash
# En GitHub.com, crea nuevo repo sin inicializar
# Luego:

cd C:\Users\user\soidoneo-v2

# Conectar con repo remoto
git remote add origin https://github.com/tu-usuario/soidoneo-v2.git

# Renombrar branch a main
git branch -M main

# Pushear todo
git push -u origin main
```

## PASO 2: Conectar a Vercel

### Opción A: Link Vercel (Recomendado)
1. Ve a https://vercel.com/new
2. Conecta tu cuenta de GitHub
3. Selecciona repositorio `soidoneo-v2`
4. Click en "Import"

### Opción B: CLI de Vercel
```bash
npm i -g vercel
cd C:\Users\user\soidoneo-v2
vercel
# Sigue las instrucciones interactivas
```

## PASO 3: Configurar Environment Variables en Vercel

En el dashboard de Vercel:
1. Ve a tu proyecto → Settings → Environment Variables
2. Agrega:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

3. ✅ Save

## PASO 4: Verificar Deployment

1. Vercel automáticamente hace deploy en cada `git push`
2. URL: `https://soidoneo-v2.vercel.app` (o tu dominio personalizado)
3. Verifica:
   - Landing page carga
   - Links de navegación funcionan
   - Auth pages renderean

## PASO 5: Agregar Dominio Personalizado (Opcional)

1. En Vercel → Settings → Domains
2. Agrega tu dominio
3. Sigue las instrucciones de DNS

## 📋 Checklist Pre-Deploy

- [ ] `.env.local` está en `.gitignore` ✓
- [ ] Variables de Supabase configuradas en Vercel ✓
- [ ] `git push` hecho y código en GitHub ✓
- [ ] Vercel build completó sin errores ✓
- [ ] Deployment live en Vercel URL ✓

## 🔍 Verificación Post-Deploy

### En Vercel:
```bash
# Revisar logs
vercel logs

# URL deployment
https://soidoneo-v2.vercel.app
```

### En tu navegador:
- http://tu-url.vercel.app → Landing ✓
- http://tu-url.vercel.app/auth/login → Login form ✓
- http://tu-url.vercel.app/auth/register → Register form ✓
- http://tu-url.vercel.app/app → Redirige a login (sin autenticación) ✓

## 🐛 Troubleshooting

### Build falla:
- Verifica `next.config.ts`
- Revisa `tsconfig.json`
- Check missing dependencies: `npm install`

### Env vars no funcionan:
- Verifica spelling exacto en Vercel dashboard
- Reinicia deployment después de agregar vars
- Usa `NEXT_PUBLIC_*` solo para públicas

### Middleware redirige incorrectamente:
- Revisa `middleware.ts`
- Verifica que Supabase está configurado
- Check Console en DevTools

## 📚 Recursos

- [Vercel Docs](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Supabase on Vercel](https://supabase.com/docs/guides/hosting/vercel)

## ✅ Siguientes Pasos

Una vez en Vercel:
1. [ ] Configurar Supabase schema completo
2. [ ] Conectar formularios a APIs
3. [ ] Testear flujo completo de autenticación
4. [ ] Agregar más preguntas al banco (500+)
5. [ ] Analytics y monitoring

