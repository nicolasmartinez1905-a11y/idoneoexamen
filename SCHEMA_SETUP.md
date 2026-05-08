# 🗄️ SOIDONEO Database Schema Setup

## ✅ Automatic Execution Option

We have an automated script ready! To use it:

### Step 1: Get Database Password
1. Go to: https://app.supabase.com/project/awoxzuczmeqakwppbgdme/settings/database
2. Look for **Database Password** (usually near the top)
3. Copy it

### Step 2: Set Environment Variable & Execute
```bash
# On Windows (Command Prompt):
set SUPABASE_DB_PASSWORD=your_password_here
node scripts/execute-schema.js

# On Windows (PowerShell):
$env:SUPABASE_DB_PASSWORD="your_password_here"
node scripts/execute-schema.js

# On macOS/Linux:
export SUPABASE_DB_PASSWORD="your_password_here"
node scripts/execute-schema.js
```

Replace `your_password_here` with the actual password.

---

## 🛠️ Manual Execution Option (Fastest)

If you don't want to find the password, use the Supabase SQL Editor:

### Step 1: Open SQL Editor
**Click here:** https://app.supabase.com/project/awoxzuczmeqakwppbgdme/sql/new

### Step 2: Copy SQL Schema
1. Open this file: `C:\Users\user\soidoneo-v2\scripts\schema-clean.sql`
2. Select all content (Ctrl+A)
3. Copy (Ctrl+C)

### Step 3: Paste & Execute
1. Paste into the Supabase SQL Editor (Ctrl+V)
2. Click **Run** button or press **Ctrl+Enter**
3. Wait for success message

---

## ✅ Verify Execution

After running the schema (either method):

1. **Go to Table Editor:**
   https://app.supabase.com/project/awoxzuczmeqakwppbgdme/editor

2. **You should see these tables:**
   - ✅ `modules` (5 rows)
   - ✅ `questions` (2 rows)
   - ✅ `user_profiles` (0 rows)
   - ✅ `flashcards` (0 rows)
   - ✅ `flashcard_progress` (0 rows)
   - ✅ `simulacro_results` (0 rows)
   - ✅ `user_module_progress` (0 rows)
   - ✅ `activity_log` (0 rows)

---

## 📋 What Gets Created

### Tables (8 total)
- User account data + stats
- Learning modules
- Exam questions
- Study flashcards
- User progress tracking
- Exam results
- Activity logs

### Features
- 🔒 **Row Level Security** - Users can only access their own data
- 📈 **Performance Indexes** - Fast queries
- 🌱 **Seed Data** - 5 modules + 2 test questions ready

---

## ⏭️ Next Steps

After schema is ready:

1. ✅ Schema execution (THIS PAGE)
2. 🔜 FASE 2: Design System + Tailwind Config
3. 🔜 FASE 3: React Components
4. 🔜 FASE 4: API Routes (10+ endpoints)
5. 🔜 FASE 5: Frontend Screens (Dashboard, Simulador, etc.)
6. 🔜 FASE 6: Authentication Flow
7. 🔜 FASE 7: Seed Production Data
8. 🔜 FASE 8: Deploy to Vercel

---

## 🐛 Troubleshooting

**"ERROR: relation already exists"**
- Normal if running schema twice. Use the `IF NOT EXISTS` clauses prevent conflicts.

**"Permission denied"**
- Ensure you're using the postgres superuser account, not a limited role.

**Tables not appearing**
- Refresh Supabase dashboard (F5)
- Clear browser cache
- Check you're in the `public` schema

**Password not working**
- Verify it's the correct database password from settings, not the Supabase password
- Try copying/pasting again (no spaces)

---

## 🔗 Useful Links

- **Supabase Dashboard:** https://app.supabase.com/projects
- **SQL Editor:** https://app.supabase.com/project/awoxzuczmeqakwppbgdme/sql
- **Table Editor:** https://app.supabase.com/project/awoxzuczmeqakwppbgdme/editor
- **Settings:** https://app.supabase.com/project/awoxzuczmeqakwppbgdme/settings/database

---

## 📝 Files Used

- `scripts/schema-clean.sql` - The SQL schema file
- `scripts/execute-schema.js` - Automated execution script
- `.env.local` - Supabase credentials
- `SCHEMA_SETUP.md` - This file

---

**Ready?** Choose your method above and execute! ✨
