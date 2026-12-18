window.PLAYHOUSE_ASSETS = Object.freeze({
  supabaseUrl: "https://runhzbfidadotjkstbiq.supabase.co",
  buckets: Object.freeze({
    persona: "persona-assets",
    pressroom: "pressroom-assets",
    receipt: "receipt-assets"
  }),
  personaImage(id) {
    return this.supabaseUrl + "/storage/v1/object/public/" + this.buckets.persona + "/" + encodeURIComponent(id) + ".webp";
  }
});
