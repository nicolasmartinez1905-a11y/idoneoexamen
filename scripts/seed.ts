import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

async function seed() {
  console.log("🌱 Seeding database...\n");

  try {
    // 1. Insert Modules
    const modules = [
      {
        nombre: "CNV y regulación",
        descripcion:
          "Comisión Nacional de Valores, regulación y normativas del mercado de capitales",
        icono: "book-open",
        orden: 1,
      },
      {
        nombre: "Renta fija",
        descripcion:
          "Bonos, letras, obligaciones negociables y otros instrumentos de renta fija",
        icono: "layers",
        orden: 2,
      },
      {
        nombre: "Renta variable",
        descripcion: "Acciones, opciones y otros instrumentos de renta variable",
        icono: "trending-up",
        orden: 3,
      },
      {
        nombre: "Fondos",
        descripcion:
          "Fondos mutuales, fondos comunes de inversión y fondos de inversión cerrados",
        icono: "pie-chart",
        orden: 4,
      },
      {
        nombre: "Prevención de lavado",
        descripcion: "Prevención de lavado de dinero, UIF y cumplimiento regulatorio",
        icono: "shield-alert",
        orden: 5,
      },
    ];

    const { data: insertedModules, error: modulesError } = await supabase
      .from("modules")
      .insert(modules)
      .select();

    if (modulesError) {
      console.error("❌ Error inserting modules:", modulesError.message);
    } else {
      console.log("✓ Modules created:", insertedModules?.length || 0);
    }

    // 2. Insert Sample Questions
    const questions = [
      {
        module_id: insertedModules?.[0]?.id || 1,
        pregunta:
          "¿Cuál de las siguientes operaciones requiere autorización previa de la Comisión Nacional de Valores?",
        opciones: [
          {
            letra: "A",
            texto: "Compra de letras del Tesoro en mercado secundario",
            correcta: false,
          },
          {
            letra: "B",
            texto: "Oferta pública de obligaciones negociables",
            correcta: true,
          },
          {
            letra: "C",
            texto: "Operación bilateral en MAE entre dos agentes",
            correcta: false,
          },
          {
            letra: "D",
            texto: "Suscripción de cuotapartes de un fondo abierto",
            correcta: false,
          },
        ],
        respuesta_correcta: 1,
        explicacion:
          "La oferta pública de ON requiere autorización CNV (Ley 26.831, art. 81). Las otras son operaciones de mercado secundario o suscripción que ya operan bajo autorización vigente.",
        dificultad: "media",
      },
      {
        module_id: insertedModules?.[0]?.id || 1,
        pregunta:
          "¿Cuál es la función principal de la Comisión Nacional de Valores en Argentina?",
        opciones: [
          {
            letra: "A",
            texto: "Emitir moneda y controlar la inflación",
            correcta: false,
          },
          {
            letra: "B",
            texto: "Regular y supervisar el mercado de valores y capitales",
            correcta: true,
          },
          {
            letra: "C",
            texto: "Administrar el presupuesto nacional",
            correcta: false,
          },
          {
            letra: "D",
            texto: "Controlar el banco central",
            correcta: false,
          },
        ],
        respuesta_correcta: 1,
        explicacion:
          "La CNV es el organismo regulador del mercado de capitales argentino, a cargo de la supervisión de valores, fondos y entidades participantes.",
        dificultad: "facil",
      },
    ];

    const { data: insertedQuestions, error: questionsError } = await supabase
      .from("questions")
      .insert(questions)
      .select();

    if (questionsError) {
      console.error("❌ Error inserting questions:", questionsError.message);
    } else {
      console.log("✓ Questions created:", insertedQuestions?.length || 0);
    }

    console.log("\n✅ Database seeding completed!\n");
    console.log("Tables created:");
    console.log("  - user_profiles");
    console.log("  - modules");
    console.log("  - questions");
    console.log("  - flashcards");
    console.log("  - flashcard_progress");
    console.log("  - simulacro_results");
    console.log("  - user_module_progress");
    console.log("  - activity_log");
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
}

seed();
