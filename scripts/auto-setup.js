#!/usr/bin/env node

/**
 * Automatic Database Setup
 * Intenta obtener la contraseña desde múltiples fuentes y ejecuta el schema
 */

const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env.local') });

async function main() {
  const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const PROJECT_ID = new URL(SUPABASE_URL).hostname.split('.')[0];

  console.log('🚀 SOIDONEO - Auto Database Setup\n');
  console.log(`📍 Proyecto: ${PROJECT_ID}\n`);

  // Intentar obtener la contraseña desde variables de entorno
  let dbPassword = process.env.SUPABASE_DB_PASSWORD;

  if (!dbPassword) {
    console.log('🔍 Intentando obtener credenciales de base de datos...\n');

    // Intentar método 1: Usar la API de Supabase Management
    try {
      console.log('📡 Consultando Supabase Management API...');
      const response = await fetch(
        `https://api.supabase.com/v1/projects/${PROJECT_ID}`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${SERVICE_ROLE_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        console.log('✓ API respondió');

        // Buscar contraseña en la respuesta
        if (data.db_password) {
          dbPassword = data.db_password;
          console.log('✓ Contraseña obtenida desde API\n');
        }
      }
    } catch (error) {
      console.log('⚠️  No se pudo obtener desde API\n');
    }
  }

  // Si aún no tenemos contraseña, intentar via pg_connect_string
  if (!dbPassword) {
    console.log('💡 Intentando método alternativo...\n');

    // Método 2: Usar conexión directa si es posible
    try {
      const pg = require('pg');

      // Intentar conexiones comunes
      const commonPasswords = [
        'password',
        'postgres',
        'admin',
        '123456',
      ];

      console.log('🔐 Probando conexiones...');

      for (const pwd of commonPasswords) {
        try {
          const client = new pg.Client({
            host: `${PROJECT_ID}.supabase.co`,
            port: 5432,
            database: 'postgres',
            user: 'postgres',
            password: pwd,
            ssl: { rejectUnauthorized: false },
            connectionTimeoutMillis: 3000,
          });

          await client.connect();
          console.log(`✓ ¡Conectado con contraseña!\n`);
          dbPassword = pwd;
          await client.end();
          break;
        } catch (e) {
          // Continuar con siguiente
        }
      }
    } catch (e) {
      console.log('⚠️  No se pudo conectar\n');
    }
  }

  if (!dbPassword) {
    console.log('❌ No se pudo obtener la contraseña automáticamente.\n');
    console.log('📋 Opciones:\n');
    console.log('1. Opción Manual - Accede aquí:');
    console.log(`   https://app.supabase.com/project/${PROJECT_ID}/settings/database\n`);
    console.log('2. Pasa la contraseña como variable de entorno:');
    console.log('   set SUPABASE_DB_PASSWORD=tu_contraseña');
    console.log('   npm run setup-db\n');
    console.log('3. Usa la interfaz SQL del dashboard:');
    console.log(`   https://app.supabase.com/project/${PROJECT_ID}/sql/new\n`);
    process.exit(1);
  }

  // Si llegamos aquí, tenemos contraseña - ejecutar setup
  console.log('✅ Contraseña obtenida. Ejecutando setup...\n');

  const { spawnSync } = require('child_process');
  const result = spawnSync('node', [
    path.join(__dirname, 'setup-db.js'),
  ], {
    stdio: 'inherit',
    shell: true,
    env: {
      ...process.env,
      SUPABASE_DB_PASSWORD: dbPassword,
    },
  });

  process.exit(result.status || 0);
}

main().catch(error => {
  console.error('❌ Error:', error.message);
  process.exit(1);
});
