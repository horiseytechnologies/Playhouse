window.PLAYHOUSE_ASSETS = Object.freeze({
  supabaseUrl: "https://runhzbfidadotjkstbiq.supabase.co",
  personaHero: window.PLAYHOUSE_UI_ASSETS?.personaRunnerHero || "images/asset_1.webp",
  folders: Object.freeze({
    personaCharacters: "characters"
  }),
  buckets: Object.freeze({
    persona: "persona-assets",
    pressroom: "pressroom-assets",
    receipt: "receipt-assets"
  }),
  personaImage(id) {
    return this.supabaseUrl + "/storage/v1/object/public/" + this.buckets.persona + "/" + this.folders.personaCharacters + "/" + encodeURIComponent(id) + ".webp";
  }
});

const personaHeroImage = document.getElementById("personaHeroImage");
if (personaHeroImage) personaHeroImage.src = window.PLAYHOUSE_ASSETS.personaHero;
