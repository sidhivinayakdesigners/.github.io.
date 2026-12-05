/**
 * Database configuration for the in-site Enquiry Chat Widget.
 * Production deploys as static HTML on GitHub Pages, so leads are stored
 * via a client-reachable database API (Supabase REST or HTTPS webhook).
 */
export const CHAT_DB_CONFIG = {
  // Option 1 (Recommended): Supabase PostgreSQL REST API
  supabaseUrl: 'https://buquywprfbdziseqqtlc.supabase.co',
  supabaseAnonKey: 'sb_publishable_cb9Orm5YMhLiPHx4Vst0ng_RW2GcqSG',
  supabaseTable: 'chat_leads',

  // Option 2: Google Apps Script Web App or custom HTTPS JSON endpoint
  endpointUrl: '',
};
