import subprocess
import sys

# Install supabase client if not exists
subprocess.check_call([sys.executable, "-m", "pip", "install", "-q", "supabase"])

from supabase import create_client, Client
import os

# Initialize Supabase client
url = "https://awoxzuczmeqakwppbgdme.supabase.co"
key = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF3b3h6dWN6bXFha3dwcGJnZG1lIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDI0MzMwOSwiZXhwIjoyMDg1ODE5MzA5fQ.JUofUzWL8uzDdLnVnnCC6KhbnpyGhC_Qq8Yt1Gdj8bs"

# Unfortunately Supabase Python client doesn't support raw SQL execution for non-RPC functions
# Best approach: Use the SQL Editor in Supabase directly, or use psql

print("⚠️  Supabase REST API doesn't support raw SQL execution directly")
print("✓ SQL schema file ready: scripts/create-schema.sql")
print("\nAlternatives:")
print("1. Use Supabase SQL Editor: https://app.supabase.com/project/awoxzuczmeqakwppbgdme/sql")
print("2. Use psql (if PostgreSQL CLI installed)")
print("3. Use Supabase CLI: supabase db push")
