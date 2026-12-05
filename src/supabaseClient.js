import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ummjsvqwtzriobnnxguw.supabase.co";
const supabaseAnonKey = "sb_publishable_oOevUUjn1lwvQTARWG0RPw_ZOp8YFFE";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);