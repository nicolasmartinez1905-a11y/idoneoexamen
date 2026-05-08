const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const supabaseUrl = 'https://awoxzuczmeqakwppbgdme.supabase.co';
const serviceRoleKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF3b3h6dWN6bXFha3dwcGJnZG1lIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDI0MzMwOSwiZXhwIjoyMDg1ODE5MzA5fQ.JUofUzWL8uzDdLnVnnCC6KhbnpyGhC_Qq8Yt1Gdj8bs';

const supabase = createClient(supabaseUrl, serviceRoleKey);

async function executeSql() {
  try {
    const sql = fs.readFileSync('scripts/create-schema.sql', 'utf-8');
    
    // Split by statements (simplified - real parsing would be more complex)
    const statements = sql.split(';').filter(s => s.trim() && !s.trim().startsWith('--'));
    
    console.log(Executing \ SQL statements...);
    
    let executed = 0;
    for (const statement of statements) {
      if (!statement.trim()) continue;
      
      const { error } = await supabase.rpc('execute_query', { 
        query: statement.trim() + ';'
      }).catch(e => ({ error: e }));
      
      if (error) {
        console.warn(Warning on statement: \);
      } else {
        executed++;
      }
    }
    
    console.log(✓ Executed \ statements successfully);
  } catch (error) {
    console.error('Error:', error.message);
  }
}

executeSql();
