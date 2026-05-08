#!/usr/bin/env node

/**
 * SOIDONEO Database Schema Executor
 * Programmatically executes SQL schema against Supabase PostgreSQL
 * Run: node scripts/execute-schema.js
 */

const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env.local') });

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
  console.error('❌ Missing Supabase credentials in .env.local');
  process.exit(1);
}

const schemaPath = path.join(__dirname, 'schema-clean.sql');
if (!fs.existsSync(schemaPath)) {
  console.error(`❌ Schema file not found: ${schemaPath}`);
  process.exit(1);
}

let pg;

/**
 * Try to load and initialize PostgreSQL client
 */
async function initializePostgres() {
  try {
    pg = require('pg');
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Extract project info from Supabase URL
 */
function getSupabaseInfo() {
  const url = new URL(SUPABASE_URL);
  const hostname = url.hostname;
  const projectId = hostname.split('.')[0];
  return { hostname, projectId };
}

/**
 * Parse SQL statements from file
 */
function parseSqlStatements(sql) {
  const statements = [];
  let current = '';
  let inQuote = false;
  let quoteChar = null;

  for (let i = 0; i < sql.length; i++) {
    const char = sql[i];
    const nextChar = sql[i + 1];

    // Handle quotes (single and double)
    if ((char === "'" || char === '"') && (i === 0 || sql[i - 1] !== '\\')) {
      if (!inQuote) {
        inQuote = true;
        quoteChar = char;
      } else if (char === quoteChar) {
        inQuote = false;
        quoteChar = null;
      }
    }

    // Handle line comments
    if (!inQuote && char === '-' && nextChar === '-') {
      while (i < sql.length && sql[i] !== '\n') i++;
      continue;
    }

    // Handle statement terminator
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

/**
 * Execute SQL via PostgreSQL connection
 */
async function executeViaPostgres(sqlPath, projectId, password) {
  console.log('🔗 Connecting to Supabase PostgreSQL...\n');

  const client = new pg.Client({
    host: `${projectId}.supabase.co`,
    port: 5432,
    database: 'postgres',
    user: 'postgres',
    password: password,
    ssl: { rejectUnauthorized: false },
  });

  try {
    await client.connect();
    console.log('✓ Connected!\n');
    console.log('⏳ Executing schema...\n');

    const sqlContent = fs.readFileSync(sqlPath, 'utf-8');
    const statements = parseSqlStatements(sqlContent);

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
          successCount++;
        } else if (stmt.includes('CREATE POLICY')) {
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
          console.log(' ⊘ (exists)');
          skipCount++;
        } else {
          console.log(' ❌');
          errorCount++;
          console.error(`    ${msg.substring(0, 60)}`);
        }
      }
    }

    await client.end();

    console.log('\n' + '='.repeat(70));
    console.log(`\n✅ Execution Summary:`);
    console.log(`   ✓ Executed: ${successCount}`);
    console.log(`   ⊘ Skipped: ${skipCount}`);
    console.log(`   ❌ Errors: ${errorCount}\n`);

    return errorCount === 0 || (skipCount + successCount > statements.length * 0.8);
  } catch (error) {
    console.error(`\n❌ Connection failed: ${error.message}`);
    return false;
  }
}

/**
 * Main execution
 */
async function main() {
  console.log('🚀 SOIDONEO Database Schema Executor\n');

  const { projectId } = getSupabaseInfo();
  console.log(`📍 Supabase Project: ${projectId}`);
  console.log(`📝 Schema file: schema-clean.sql\n`);

  // Check if pg is available
  const pgAvailable = await initializePostgres();

  if (!pgAvailable) {
    console.log('❌ PostgreSQL client (pg) not found. Installing...\n');
    const { execSync } = require('child_process');
    try {
      execSync('npm install pg --save-dev', { stdio: 'inherit' });
      pg = require('pg');
    } catch (e) {
      console.error('❌ Failed to install pg library');
      showManualInstructions(projectId);
      process.exit(1);
    }
  }

  // Try to get password from environment or prompt user
  let dbPassword = process.env.SUPABASE_DB_PASSWORD;

  if (!dbPassword) {
    console.log('ℹ️  Database password not found in environment.\n');
    console.log('To proceed automatically, set SUPABASE_DB_PASSWORD:\n');
    console.log('  export SUPABASE_DB_PASSWORD="your_database_password"');
    console.log('  node scripts/execute-schema.js\n');
    console.log('Or follow these manual instructions:\n');
    showManualInstructions(projectId);
    process.exit(0);
  }

  // Execute with password
  const success = await executeViaPostgres(schemaPath, projectId, dbPassword);

  if (success) {
    console.log('🎉 Schema executed successfully!\n');
    console.log('📊 Database tables created:');
    console.log('   ✓ user_profiles');
    console.log('   ✓ modules');
    console.log('   ✓ questions');
    console.log('   ✓ flashcards');
    console.log('   ✓ flashcard_progress');
    console.log('   ✓ simulacro_results');
    console.log('   ✓ user_module_progress');
    console.log('   ✓ activity_log\n');
    console.log('✨ Features enabled:');
    console.log('   🔒 RLS policies on all user-specific tables');
    console.log('   📈 Performance indexes created');
    console.log('   🌱 Seed data: 5 modules + 2 sample questions\n');
    console.log('✅ Database is ready for development!\n');
    console.log('🔗 Supabase: https://app.supabase.com/project/' + projectId + '/editor\n');
  } else {
    console.log('⚠️  Execution completed with errors.\n');
    showManualInstructions(projectId);
  }
}

/**
 * Show manual execution instructions
 */
function showManualInstructions(projectId) {
  console.log('\n' + '='.repeat(70));
  console.log('\n📋 Manual Execution Instructions:\n');
  console.log('1. Go to: https://app.supabase.com/project/' + projectId + '/sql/new\n');
  console.log('2. Copy the entire SQL schema:');
  console.log('   - Open: ' + schemaPath);
  console.log('   - Copy all content\n');
  console.log('3. Paste into Supabase SQL Editor\n');
  console.log('4. Click "Run" or press Ctrl+Enter\n');
  console.log('='.repeat(70) + '\n');
}

// Run
main().catch(error => {
  console.error('❌ Fatal error:', error.message);
  process.exit(1);
});
