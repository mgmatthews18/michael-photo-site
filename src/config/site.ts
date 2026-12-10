// ---------------------------------------------------------------
// Site settings. Edit this file to change names, links and embeds.
// ---------------------------------------------------------------

export const site = {
  name: "Michael Matthews",
  firstName: "Michael",
  city: "Reno",
  region: "Reno, Nevada",
  tagline: "Portraits and films about people.",
  description:
    "Award-winning photographer and filmmaker in Reno, Nevada. Portraits, sports, founder films, brand documentaries and Live Studio event activations.",
  email: "michael@wearemagicians.com",
  url: "https://michael-photo-site.pages.dev",
  social: {
    instagram: "https://instagram.com/creatingmichael",
    youtube: "https://youtube.com/@creatingmichael",
    linkedin: "https://linkedin.com/in/creatingmichael",
  },
};

// HighLevel embeds.
// Paste the URL from the HighLevel "embed" code (the iframe src), for example
//   https://api.leadconnectorhq.com/widget/form/XXXXXXXX
//   https://api.leadconnectorhq.com/widget/booking/XXXXXXXX
// Leave a value empty ("") and the site shows a placeholder box instead.
export const highlevel = {
  contact: "",        // general "Start a project" form
  portraits: "",      // portrait session booking calendar or form
  athlete: "",        // athlete session booking
  team: "",           // team / media day quote form
  brands: "",         // discovery call calendar
  liveStudio: "",     // Live Studio "check your date" form
  nominate: "",       // Portraits of Reno nomination form
};

// Prices. Leave "" to show "$___" until you decide.
export const prices = {
  portraitMini: "175",
  portraitSignature: "500",
  portraitIndividual: "250",
  portraitPrints: "150",
  athleteSession: "",
  mediaDay: "",
  gameCoverage: "",
  founderStory: "",
  activationDay: "",
  liveEssential: "2,000",
  liveSignature: "",
  liveFlagship: "10,000",
};

export const price = (v: string) => (v ? `$${v}` : "$___");

export const nav = [
  { href: "/portraits/", label: "Portraits", key: "portraits" },
  { href: "/sports/", label: "Sports", key: "sports" },
  { href: "/brands/", label: "Brands", key: "brands" },
  { href: "/live-studio/", label: "Live Studio", key: "live" },
  { href: "/portraits-of-reno/", label: "Portraits of Reno", key: "series" },
  { href: "/about/", label: "About", key: "about" },
  { href: "/contact/", label: "Contact", key: "contact" },
];
