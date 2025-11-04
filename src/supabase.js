import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://rnfusdougifpfccevkvi.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJuZnVzZG91Z2lmcGZjY2V2a3ZpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTczMjg1NjAsImV4cCI6MjA3MjkwNDU2MH0.cGhh3ZPCLs6HJIVNn8yWStLlrNx_AZCUTLf-nww6Nbo'

export const supabase = createClient(supabaseUrl, supabaseKey)
