import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://uiftqmlrdwynffhbgzgi.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVpZnRxbWxyZHd5bmZmaGJnemdpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMxNTE2MjQsImV4cCI6MjA5ODcyNzYyNH0.f9R1p2jPZqSFzBcj9QpeDx__LuSD4QGExkXftFNJttA";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
