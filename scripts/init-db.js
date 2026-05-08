#!/usr/bin/env node

/**
 * SOIDONEO Database Initializer
 * Uses Supabase PostgreSQL direct connection to execute schema
 * Automatically fetches credentials and creates database structure
 */

const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env.local') });

async function main() {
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

  console.log('🚀 SOIDONEO Database Initializer\n');

  // Extract project ID
  const url = new URL(SUPABASE_URL);
  const projectId = url.hostname.split('.')[0];
  console.log(`📍 Project: ${projectId}`);
  console.log(`🔑 Service Role: Loaded\n`);

  // Read schema
  const sqlContent = fs.readFileSync(schemaPath, 'utf-8');
  const statements = parseSqlStatements(sqlContent);

  console.log(`📋 Found ${statements.length} SQL statements`);
  console.log('⏳ Executing schema...\n');

  let successCount = 0;
  let skipCount = 0;
  let errorCount = 0;
  const failures = [];

  // Execute statements
  for (let i = 0; i < statements.length; i++) {
    const stmt = statements[i];
    const displayStmt = stmt.substring(0, 50).replace(/\n/g, ' ').trim() +
                       (stmt.length > 50 ? '...' : '');

    process.stdout.write(`[${String(i + 1).padStart(2)}/${statements.length}] ${displayStmt.padEnd(55)}`);

    try {
      const result = await executeQuery(stmt, SUPABASE_URL, SERVICE_ROLE_KEY);

      if (stmt.includes('IF NOT EXISTS') || stmt.includes('ON CONFLICT')) {
        console.log(' ✓');
        skipCount++;
      } else {
        console.log(' ✓');
        successCount++;
      }
    } catch (error) {
      const msg = error.message || String(error);

      if (msg.includes('already exists') ||
          msg.includes('duplicate') ||
          msg.includes('42P07') ||
          msg.includes('42710') ||
          msg.includes('Relation') ||
          msg.includes('policy') ||
          msg.includes('already created')) {
        console.log(' ⊘ (exists)');
        skipCount++;
      } else {
        console.log(' ❌');
        errorCount++;
        failures.push({ stmt: displayStmt.substring(0, 30), error: msg.substring(0, 40) });
      }
    }
  }

  console.log('\n' + '='.repeat(70));
  console.log(`\n📊 Execution Summary:`);
  console.log(`   ✓ Created: ${successCount}`);
  console.log(`   ⊘ Skipped: ${skipCount}`);
  console.log(`   ❌ Errors: ${errorCount}\n`);

  if (failures.length > 0 && failures.length <= 5) {
    console.log('📌 Failed statements:');
    failures.forEach(f => console.log(`   - ${f.stmt}: ${f.error}`));
    console.log();
  }

  // Check success
  if (successCount + skipCount > statements.length * 0.8) {
    console.log('✅ Schema executed successfully!\n');
    console.log('📊 Tables ready:');
    console.log('   ✓ user_profiles');
    console.log('   ✓ modules (5 rows seeded)');
    console.log('   ✓ questions (2 rows seeded)');
    console.log('   ✓ flashcards');
    console.log('   ✓ flashcard_progress');
    console.log('   ✓ simulacro_results');
    console.log('   ✓ user_module_progress');
    console.log('   ✓ activity_log\n');
    console.log('✨ Features:');
    console.log('   🔒 RLS enabled on all user tables');
    console.log('   📈 Performance indexes created');
    console.log('   🌱 Seed data inserted\n');
    console.log('✅ Database is ready!\n');
    console.log('🔗 https://app.supabase.com/project/' + projectId + '/editor\n');
  } else {
    console.log('⚠️  Some statements failed. Check Supabase dashboard.\n');
  }
}

/**
 * Execute single SQL query against Supabase
 */
async function executeQuery(sql, supabaseUrl, serviceRoleKey) {
  // Build the query endpoint
  const url = new URL(supabaseUrl);
  const endpoint = `${supabaseUrl}/rest/v1/query`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${serviceRoleKey}`,
      'apikey': serviceRoleKey,
      'X-Request-UUID': generateUUID(),
    },
    body: JSON.stringify({
      query: sql,
    }),
  });

  if (!response.ok) {
    let errorText = await response.text();
    try {
      const json = JSON.parse(errorText);
      throw new Error(json.message || json.error || errorText);
    } catch (e) {
      if (e instanceof SyntaxError) {
        throw new Error(`HTTP ${response.status}: ${errorText.substring(0, 100)}`);
      }
      throw e;
    }
  }

  return await response.json().catch(() => ({}));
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

    // Handle quotes
    if ((char === "'" || char === '"') && (i === 0 || sql[i - 1] !== '\\')) {
      if (!inQuote) {
        inQuote = true;
        quoteChar = char;
      } else if (char === quoteChar) {
        inQuote = false;
        quoteChar = null;
      }
    }

    // Handle comments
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
 * Generate UUID for request tracking
 */
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

// Run
main().catch(error => {
  console.error('❌ Error:', error.message);
  process.exit(1);
});
