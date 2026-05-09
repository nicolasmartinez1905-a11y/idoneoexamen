const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const MODULES = [
  {
    id: 1,
    nombre: "Marco normativo (Ley 26.831, OPA, emisoras)",
    descripcion: "Legislación fundamental del mercado de valores, ofertas públicas y regulación de emisoras",
    icono: "book-open",
    orden: 1
  },
  {
    id: 2,
    nombre: "Prevención de lavado de activos (PLD-CFT)",
    descripcion: "Medidas contra lavado de dinero y financiamiento del terrorismo",
    icono: "shield-alert",
    orden: 2
  },
  {
    id: 3,
    nombre: "Transparencia y gobierno corporativo",
    descripcion: "Principios de buen gobierno corporativo y divulgación de información",
    icono: "target",
    orden: 3
  },
  {
    id: 4,
    nombre: "Análisis, contabilidad, NIIF, renta fija, renta variable",
    descripcion: "Análisis fundamental, estados financieros, instrumentos de inversión",
    icono: "chart-line",
    orden: 4
  },
  {
    id: 5,
    nombre: "Agentes, instrumentos, operaciones, derivados",
    descripcion: "Intermediarios, tipos de valores, derivados financieros",
    icono: "layers",
    orden: 5
  },
  {
    id: 6,
    nombre: "Fondos comunes de inversión y fideicomisos",
    descripcion: "Fondos de inversión, fondos de fondos y contratos fiduciarios",
    icono: "briefcase",
    orden: 6
  }
];

async function insertModules() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    console.error('❌ Error: Missing Supabase credentials');
    process.exit(1);
  }

  const client = createClient(url, key);

  try {
    for (const module of MODULES) {
      const { error } = await client
        .from('modules')
        .insert({
          id: module.id,
          nombre: module.nombre,
          descripcion: module.descripcion,
          icono: module.icono,
          orden: module.orden
        });

      if (error) {
        if (error.code === '23505') { // Unique violation - already exists
          console.log(`✓ Module ${module.id}: ${module.nombre} (already exists)`);
        } else {
          console.error(`❌ Error inserting module ${module.id}: ${error.message}`);
        }
      } else {
        console.log(`✓ Module ${module.id}: ${module.nombre}`);
      }
    }

    console.log('\n✅ All modules processed!');
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

insertModules();
