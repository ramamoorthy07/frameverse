import type { CategorySlug, Service, ServicePackage } from "@/types";
import { stockPhotos as stock, studioPhotos as studio } from "@/data/photos";

type TierInclusions = Record<"essential" | "signature" | "heirloom", string[]>;

const DELIVERY = "Edited high-resolution photographs in a private online gallery";

function tiers(slug: CategorySlug, inclusions: TierInclusions): ServicePackage[] {
  return [
    {
      id: `${slug}-essential`,
      name: "Essential",
      summary: "Focused coverage of the moments that matter most.",
      inclusions: [...inclusions.essential, DELIVERY],
    },
    {
      id: `${slug}-signature`,
      name: "Signature",
      summary: "Our most-requested balance of candid and portrait storytelling.",
      inclusions: [...inclusions.signature, DELIVERY],
    },
    {
      id: `${slug}-heirloom`,
      name: "Heirloom",
      summary: "The complete story, designed to be passed down.",
      inclusions: [...inclusions.heirloom, DELIVERY],
    },
  ];
}

export const PACKAGE_NOTE =
  "Package inclusions are indicative. Final coverage, deliverables and pricing are confirmed with you on enquiry.";

export const services: Service[] = [
  {
    slug: "wedding",
    title: "Wedding",
    shortDescription: "Every ritual, every glance, every tear of joy.",
    description:
      "From the haldi to the final farewell, we document your wedding as a complete, honest story, blending candid moments with cinematic portraits of the two of you and the people you love.",
    highlights: ["Candid & traditional coverage", "Bride & groom portraits", "Heirloom album design"],
    image: studio.ceremonyLaughter,
    packages: tiers("wedding", {
      essential: ["Coverage of the main ceremony", "Family & couple portraits"],
      signature: ["Ceremony and reception coverage", "Candid + traditional photography", "Bridal portrait session"],
      heirloom: ["Multi-event coverage across your celebrations", "Two photographers", "Handcrafted heirloom album"],
    }),
  },
  {
    slug: "engagement",
    title: "Engagement",
    shortDescription: "The first chapter, beautifully lit.",
    description:
      "Engagement ceremonies and couple portrait sessions shaped around your personalities, with directed posing when you want it and space to simply be together when you don't.",
    highlights: ["Ceremony coverage", "Styled couple portraits", "Studio or location"],
    image: studio.forehead,
    packages: tiers("engagement", {
      essential: ["Ring ceremony coverage", "Couple portraits"],
      signature: ["Full engagement event coverage", "Styled couple portrait session"],
      heirloom: ["Event + separate pre-wedding session", "Album design", "Two looks / locations"],
    }),
  },
  {
    slug: "birthday",
    title: "Birthday",
    shortDescription: "Candles, chaos and pure joy.",
    description:
      "First birthdays, milestone celebrations and intimate gatherings. We capture the decor, the cake, the guests and the unscripted laughter in between.",
    highlights: ["Candid party coverage", "Family portraits", "Decor & detail shots"],
    image: stock.birthdayCandles,
    packages: tiers("birthday", {
      essential: ["Cake cutting & key moments", "Family group photos"],
      signature: ["Full party coverage", "Decor and detail photography", "Family portrait corner"],
      heirloom: ["Pre-party portrait session", "Full event coverage", "Printed keepsake album"],
    }),
  },
  {
    slug: "baby-shower",
    title: "Baby Shower",
    shortDescription: "Blessings, garlands and gentle anticipation.",
    description:
      "Seemantham, valaikappu and modern baby showers alike. We photograph the rituals, the blessings and the glow of the mother-to-be with grace and warmth.",
    highlights: ["Ritual coverage", "Mother-to-be portraits", "Family blessings"],
    image: stock.showerSaree,
    packages: tiers("baby-shower", {
      essential: ["Ceremony coverage", "Family portraits"],
      signature: ["Full ceremony coverage", "Mother-to-be portrait session"],
      heirloom: ["Ceremony + couple maternity portraits", "Album design", "Decor & detail coverage"],
    }),
  },
  {
    slug: "baby-shoot",
    title: "Baby Shoot",
    shortDescription: "Tiny hands, fleeting moments.",
    description:
      "Calm, baby-led newborn and infant sessions with safe posing, soft light and plenty of time for feeds and cuddles. Parents and siblings are always welcome in the frame.",
    highlights: ["Newborn & infant sessions", "Safe, gentle posing", "Family frames"],
    image: stock.babyWrapped,
    packages: tiers("baby-shoot", {
      essential: ["Short baby-led session", "A curated set of portraits"],
      signature: ["Unhurried session with outfit changes", "Parent & sibling portraits"],
      heirloom: ["Extended session with themed setups", "Family portraits", "Fine-art prints"],
    }),
  },
  {
    slug: "maternity",
    title: "Maternity",
    shortDescription: "Celebrating the wait with grace.",
    description:
      "Elegant maternity portraits in the studio or outdoors at golden hour. We guide every pose so you feel comfortable, confident and beautifully yourself.",
    highlights: ["Studio or outdoor", "Guided posing", "Couple portraits"],
    image: stock.maternitySaree,
    packages: tiers("maternity", {
      essential: ["Solo maternity session", "One look"],
      signature: ["Solo + couple portraits", "Two looks", "Golden-hour outdoor option"],
      heirloom: ["Multiple looks and locations", "Couple & family portraits", "Fine-art album"],
    }),
  },
  {
    slug: "corporate",
    title: "Corporate Events",
    shortDescription: "Conferences, launches and leadership.",
    description:
      "Discreet, professional coverage of conferences, product launches, award nights and team events, plus polished portraits for your leadership and brand.",
    highlights: ["Event coverage", "Speaker & stage photography", "Headshots"],
    image: stock.corporateSpeaker,
    packages: tiers("corporate", {
      essential: ["Half-day event coverage", "Key speakers & moments"],
      signature: ["Full-day event coverage", "Speaker, audience & networking coverage"],
      heirloom: ["Multi-day coverage", "On-site headshot studio", "Priority turnaround"],
    }),
  },
];

export const findService = (slug: string) => services.find((s) => s.slug === slug);
export const findPackage = (id: string) =>
  services.flatMap((s) => s.packages).find((p) => p.id === id);
