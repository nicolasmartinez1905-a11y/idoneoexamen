# 🗄️ SOIDONEO Database Setup

## Status: ✅ Schema Ready for Execution

The SQL schema has been prepared and is ready to execute in Supabase.

---

## 🚀 Quick Setup (2 minutes)

### Step 1: Open Supabase SQL Editor
**Click here:**
https://app.supabase.com/project/awoxzuczmeqakwppbgdme/sql/new

### Step 2: Copy & Paste SQL
Copy the complete content from:
```
C:\Users\user\soidoneo-v2\scripts\create-schema.sql
```

Paste it into the Supabase SQL Editor.

### Step 3: Execute
Press **Ctrl+Enter** or click the **Run** button.

---

## ✅ Expected Result

After execution, you should see in **Table Editor**:

| Table | Rows | Notes |
|-------|------|-------|
| `modules` | 5 | CNV, Renta fija, etc. |
| `questions` | 2+ | Sample questions seeded |
| `user_profiles` | 0 | Created, awaiting users |
| `flashcards` | 0 | Created, empty |
| `flashcard_progress` | 0 | Created, empty |
| `simulacro_results` | 0 | Created, empty |
| `user_module_progress` | 0 | Created, empty |
| `activity_log` | 0 | Created, empty |

---

## 📋 What Gets Created

### Tables (8 total)
- ✅ `user_profiles` — User account data + stats
- ✅ `modules` — Learning modules (CNV, Renta fija, etc.)
- ✅ `questions` — Bank of exam questions
- ✅ `flashcards` — Study cards
- ✅ `flashcard_progress` — User's flashcard learning progress
- ✅ `simulacro_results` — Exam simulation results
- ✅ `user_module_progress` — Module completion tracking
- ✅ `activity_log` — Daily activity log (for heatmap)

### Indexes (4 total)
- ✅ `idx_questions_module` — Fast question lookups
- ✅ `idx_simulacro_user_date` — Fast stats queries
- ✅ `idx_activity_user` — Fast activity queries
- ✅ `idx_flashcard_progress_user` — Fast progress queries

### Row Level Security (RLS)
- ✅ Enabled on all user-specific tables
- ✅ Policies restrict users to their own data
- ✅ Public tables (modules, questions) readable by all

### Seed Data
- ✅ 5 Modules inserted
- ✅ 2 Sample questions inserted
- ✅ Ready for production data

---

## 🐛 Troubleshooting

### "Relation does not exist"
- Clear browser cache and refresh Supabase
- Verify tables appear in Table Editor after execution

### "Policy already exists"
- This is normal if running schema twice
- The `CREATE POLICY IF NOT EXISTS` prevents duplicates

### Tables not appearing
- Refresh the Supabase dashboard (F5)
- Check the SQL execution log for errors
- Verify you're in the `public` schema

---

## 📝 SQL Files Reference

- **`scripts/create-schema.sql`** — Complete DDL + RLS + seed data
- **`scripts/seed.ts`** — TypeScript seed script (for Node.js)
- **`DATABASE_SETUP.md`** — This file

---

## ✨ Next Steps

After schema execution:

1. ✅ Verify tables in Supabase Table Editor
2. 🔜 FASE 2: Tailwind config + React components
3. 🔜 FASE 3: API routes (Next.js)
4. 🔜 FASE 4: Auth flow (login/register)
5. 🔜 FASE 5: Dashboard + Simulador
6. 🔜 FASE 6: Deploy to Vercel

---

## 🔗 Useful Links

- **Supabase Dashboard:** https://app.supabase.com/projects
- **SQL Editor:** https://app.supabase.com/project/awoxzuczmeqakwppbgdme/sql
- **Table Editor:** https://app.supabase.com/project/awoxzuczmeqakwppbgdme/editor
- **Auth:** https://app.supabase.com/project/awoxzuczmeqakwppbgdme/auth/users

---

**Ready?** Execute the SQL and reply when done! ✨

