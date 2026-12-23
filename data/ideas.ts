import type { CategorySlug } from "@/types";

/** Curated creative prompts used by the mock "theme & pose" assistant. */
export const creativeIdeas: Record<CategorySlug, { themes: { title: string; description: string }[]; poses: string[] }> = {
  wedding: {
    themes: [
      { title: "Golden Ritual", description: "Warm, documentary coverage of ceremonies lit by lamps and sunlight." },
      { title: "Monochrome Heirloom", description: "Timeless black-and-white frames of family, tears and laughter." },
      { title: "Editorial Bride", description: "Sculpted spotlight portraits inspired by fashion magazines." },
    ],
    poses: ["Forehead touch with closed eyes", "Walking hand in hand, looking back", "Bride adjusting bangles at the mirror", "Garland exchange mid-laugh", "Quiet seated portrait with joined hands"],
  },
  engagement: {
    themes: [
      { title: "Candlelit Promise", description: "Low, warm light with floral backdrops and soft bokeh." },
      { title: "Silhouette & Colour", description: "Bold studio colour with a dramatic silhouette composition." },
      { title: "City Neon", description: "Night portraits with reflections and neon glow." },
    ],
    poses: ["Ring reveal close-up", "Back-to-back with a shared glance", "Forehead kiss", "Seated together on an ornate sofa", "Slow dance in place"],
  },
  birthday: {
    themes: [
      { title: "Pastel Party", description: "Soft pastel decor, balloons and candid joy." },
      { title: "Cake Smash Story", description: "A playful sequence from first poke to full chaos." },
      { title: "Milestone Portrait", description: "A calm portrait session before the guests arrive." },
    ],
    poses: ["Blowing candles with family leaning in", "Mid-air confetti toss", "Sitting among balloons", "Grandparents' laps", "Surprise reaction at the door"],
  },
  "baby-shower": {
    themes: [
      { title: "Seemantham Grace", description: "Traditional rituals with garlands, bangles and blessings." },
      { title: "Garden Blessings", description: "Outdoor natural-light portraits under trees and flowers." },
      { title: "Modern Reveal", description: "Colourful balloon arches and celebration smoke." },
    ],
    poses: ["Bangles being slipped on by elders", "Hands framing the bump", "Couple gazing at the bump", "Mother-to-be with garland, eyes closed", "Family blessing circle"],
  },
  "baby-shoot": {
    themes: [
      { title: "Soft Neutrals", description: "Cream wraps, natural textures and window light." },
      { title: "Heirloom Props", description: "Wooden crates, baskets and family heirlooms." },
      { title: "Family Nest", description: "Parents' hands and arms framing the baby." },
    ],
    poses: ["Swaddled sleeping pose", "Tiny hand holding a parent's finger", "Baby in a basket nest", "Sibling kiss on the forehead", "Parents cradling from above"],
  },
  maternity: {
    themes: [
      { title: "Golden Hour Glow", description: "Backlit outdoor portraits as the sun sets." },
      { title: "Silk & Saree", description: "Flowing traditional drapes with elegant studio light." },
      { title: "Beachside Wait", description: "Wind, waves and a flowing gown." },
    ],
    poses: ["Side profile with hands on the bump", "Partner kneeling, ear to the bump", "Walking away, looking over the shoulder", "Silhouette against the sky", "Seated with fabric pooling around"],
  },
  corporate: {
    themes: [
      { title: "Keynote Energy", description: "Dynamic stage coverage with audience reactions." },
      { title: "Brand Story", description: "Detail shots of branding, products and venue." },
      { title: "Leadership Portraits", description: "Clean, confident headshots and environmental portraits." },
    ],
    poses: ["Speaker mid-gesture on stage", "Panel laughter moment", "Networking handshake", "Team group portrait", "Executive environmental portrait"],
  },
};
