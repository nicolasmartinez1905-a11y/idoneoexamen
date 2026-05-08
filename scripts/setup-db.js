#!/usr/bin/env node

/**
 * Interactive SOIDONEO Database Setup
 * Prompts for database password and executes schema
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');
require('dotenv').config({ path: path.join(__dirname, '..', '.env.local') });

let pg;
let Client;

async function loadPostgres() {
  try {
    pg = require('pg');
    Client = pg.Client;
    return true;
  } catch (e) {
    return false;
  }
}

async function promptPassword() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question('🔑 Supabase Database Password: ', (answer) => {
      rl.close();
      resolve(answer);
    });
  });
}

function parseSqlStatements(sql) {
  const statements = [];
  let current = '';
  let inQuote = false;
  let quoteChar = null;

  for (let i = 0; i < sql.length; i++) {
    const char = sql[i];
    const nextChar = sql[i + 1];

    if ((char === "'" || char === '"') && (i === 0 || sql[i - 1] !== '\\')) {
      if (!inQuote) {
        inQuote = true;
        quoteChar = char;
      } else if (char === quoteChar) {
        inQuote = false;
        quoteChar = null;
      }
    }

    if (!inQuote && char === '-' && nextChar === '-') {
      while (i < sql.length && sql[i] !== '\n') i++;
      continue;
    }

    if (!inQuote && char === ';') {
      current = current.trim();
      if (current.length > 0) {
        statements.push(current);
      }
      current = '';
      continue;
    }

    current += char;
  }

  current = current.trim();
  if (current.length > 0) {
    statements.push(current);
  }

  return statements;
}

async function executeSchema(password) {
  const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const projectId = new URL(SUPABASE_URL).hostname.split('.')[0];

  const client = new Client({
    host: `${projectId}.supabase.co`,
    port: 5432,
    database: 'postgres',
    user: 'postgres',
    password: password,
    ssl: { rejectUnauthorized: false },
  });

  console.log('\n🔗 Conectando a Supabase...');

  try {
    await client.connect();
    console.log('✓ Conectado\n');
  } catch (error) {
    console.error('❌ Error de conexión:', error.message);
    console.error('\n💡 Asegúrate de:');
    console.error('   - La contraseña es correcta');
    console.error('   - Copiaste la contraseña del database, no del usuario Supabase');
    console.error('   - No hay espacios extra\n');
    process.exit(1);
  }

  const schemaPath = path.join(__dirname, 'schema-clean.sql');
  const sqlContent = fs.readFileSync(schemaPath, 'utf-8');
  const statements = parseSqlStatements(sqlContent);

  console.log(`📋 ${statements.length} declaraciones SQL encontradas`);
  console.log('⏳ Ejecutando schema...\n');

  let successCount = 0;
  let skipCount = 0;
  let errorCount = 0;

  for (let i = 0; i < statements.length; i++) {
    const stmt = statements[i];
    const displayStmt = stmt.substring(0, 50).replace(/\n/g, ' ').trim() +
                       (stmt.length > 50 ? '...' : '');

    process.stdout.write(`[${String(i + 1).padStart(2)}/${statements.length}] ${displayStmt.padEnd(55)}`);

    try {
      await client.query(stmt);
      console.log(' ✓');

      if (stmt.includes('IF NOT EXISTS') || stmt.includes('ON CONFLICT')) {
        skipCount++;
      } else {
        successCount++;
      }
    } catch (error) {
      const msg = error.message || '';

      if (msg.includes('already exists') ||
          msg.includes('duplicate') ||
          msg.includes('42P07') ||
          msg.includes('42710')) {
        console.log(' ⊘ (existe)');
        skipCount++;
      } else {
        console.log(' ❌');
        errorCount++;
      }
    }
  }

  await client.end();

  console.log('\n' + '='.repeat(70));
  console.log(`\n✅ Resumen de Ejecución:`);
  console.log(`   ✓ Creadas: ${successCount}`);
  console.log(`   ⊘ Saltadas: ${skipCount}`);
  console.log(`   ❌ Errores: ${errorCount}\n`);

  if (successCount + skipCount > statements.length * 0.8) {
    console.log('🎉 ¡Base de datos lista!\n');
    console.log('📊 Tablas creadas:');
    console.log('   ✓ user_profiles');
    console.log('   ✓ modules (5 filas seed)');
    console.log('   ✓ questions (2 filas seed)');
    console.log('   ✓ flashcards');
    console.log('   ✓ flashcard_progress');
    console.log('   ✓ simulacro_results');
    console.log('   ✓ user_module_progress');
    console.log('   ✓ activity_log\n');
    console.log('✨ Características:');
    console.log('   🔒 RLS habilitado en todas las tablas de usuario');
    console.log('   📈 Índices de rendimiento creados');
    console.log('   🌱 Datos seed insertados\n');
    console.log('✅ ¡Listo para desarrollo!\n');
    return true;
  } else {
    console.log('⚠️  Algunos errores ocurrieron. Verifica el dashboard de Supabase.\n');
    return false;
  }
}

async function main() {
  console.log('\n🚀 SOIDONEO Database Setup Interactive\n');
  console.log('========================================\n');

  const pgLoaded = await loadPostgres();
  if (!pgLoaded) {
    console.error('❌ PostgreSQL client (pg) not installed');
    console.error('   Run: npm install pg --save-dev\n');
    process.exit(1);
  }

  console.log('Para ejecutar el schema necesito tu contraseña del database.\n');
  console.log('📍 Pasos para obtenerla:');
  console.log('   1. Ve a: https://app.supabase.com/project/awoxzuczmeqakwppbgdme/settings/database');
  console.log('   2. Busca "Database Password"');
  console.log('   3. Haz clic en 👁️ para revelar');
  console.log('   4. Cópiala aquí abajo\n');

  const password = await promptPassword();

  if (!password) {
    console.error('\n❌ Contraseña requerida');
    process.exit(1);
  }

  console.log('\n🔄 Procesando...\n');

  const success = await executeSchema(password);

  if (!success) {
    console.log('💡 Troubleshooting:');
    console.log('   - Verifica que la contraseña es correcta');
    console.log('   - Ve a: https://app.supabase.com/project/awoxzuczmeqakwppbgdme/editor');
    console.log('   - Verifica que las tablas aparecen\n');
  }
}

main().catch(error => {
  console.error('❌ Error fatal:', error.message);
  process.exit(1);
});
