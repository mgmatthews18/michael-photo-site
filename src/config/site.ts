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
  nominate: "",       // Portraits of Reno nomination form (for later)
};

// Prices. Leave "" to show "$___" until you decide.
export const prices = {
  portraitMini: "225",
  portraitSignature: "700",
  portraitIndividual: "250",
  portraitPrints: "150",
  athleteSession: "225",
  mediaDay: "600–1,200",
  gameCoverage: "225",
  founderStory: "",
  activationDay: "",
  liveEssential: "2,000",
  liveSignature: "",
  liveFlagship: "10,000",
};

export const price = (v: string) => (v ? `$${v}` : "$___");

export const services = [
  { href: "/portraits/", label: "Portraits", note: "Families, kids, individuals", key: "portraits" },
  { href: "/sports/", label: "Sports and teams", note: "Athletes, media days, leagues", key: "sports" },
  { href: "/brands/", label: "Founders and brands", note: "Founder films, brand stories", key: "brands" },
  { href: "/live-studio/", label: "Live Studio", note: "Event portraits, instant prints", key: "live" },
];

// Top-level menu. "Services" opens the list above. Add future items (classes, courses, shop) here.
export const nav = [
  { href: "/stories/", label: "Stories", key: "stories" },
  { href: "/about/", label: "About", key: "about" },
];

export const cta = { href: "/contact/", label: "Book now" };

// Sample client galleries shown on the Portraits page.
export const sampleGalleries = [
  { label: "Family session", note: "Natural and candid", url: "https://wonderpix.pixieset.com/tiffandbrandon/", cover: "/images/sample-tiffandbrandon.jpg", alt: "A family walking a ranch road hand in hand with their dog" },
  { label: "Family session", note: "Stylized", url: "https://wonderpix.pixieset.com/brandiandammo-1/", cover: "/images/sample-brandiandammo.jpg", alt: "A boy smiling between rows of dry corn stalks" },
];
