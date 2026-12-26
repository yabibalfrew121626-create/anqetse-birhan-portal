import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://yujtaighnzrvyekkwlgi.supabase.co';
const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_n9Do_HMRsVs9T_x004YZw_pME2s22Z';

export const supabase = createClient(supabaseUrl, supabasePublishableKey);
