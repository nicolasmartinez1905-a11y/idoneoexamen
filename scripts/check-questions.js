const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

async function checkQuestions() {
  const client = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  // Total questions
  const { count: totalCount } = await client
    .from('questions')
    .select('*', { count: 'exact', head: true });

  // Difficult questions
  const { data: dificiles } = await client
    .from('questions')
    .select('id, module_id, dificultad, pregunta')
    .eq('dificultad', 'dificil');

  console.log('\n📊 Database Stats:');
  console.log(`Total preguntas: ${totalCount}`);
  console.log(`Preguntas dificiles: ${dificiles?.length}`);

  // By module
  const byModule = {};
  dificiles?.forEach(q => {
    if (!byModule[q.module_id]) byModule[q.module_id] = 0;
    byModule[q.module_id]++;
  });

  console.log('\nPor módulo (dificiles):');
  Object.entries(byModule).forEach(([mod, count]) => {
    console.log(`  Módulo ${mod}: ${count} preguntas`);
  });
}

checkQuestions().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
