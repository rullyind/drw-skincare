/* DRW Skincare — Supabase browser client.
 * The publishable key is safe to expose in browser code. Never put a service_role key here.
 */
(function () {
  "use strict";
  const SUPABASE_URL = "https://kbojppwbmhrxbgzqeigi.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_jACY-ud95AAOWeLGJnsi8A_wCJ0RFNM";

  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
  script.async = true;
  script.onload = function () {
    if (!window.supabase || !window.supabase.createClient) {
      console.error("Supabase JS gagal dimuat.");
      return;
    }
    window.DRW_SUPABASE = window.supabase.createClient(
      SUPABASE_URL,
      SUPABASE_PUBLISHABLE_KEY,
      { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }
    );
    window.dispatchEvent(new Event("drwSupabaseReady"));
  };
  script.onerror = function () {
    console.error("Tidak dapat memuat Supabase JS.");
  };
  document.head.appendChild(script);
})();
