import type { Story } from "@/types";
import { studioPhotos as s } from "@/data/photos";

export const stories: Story[] = [
  {
    slug: "garlands-and-golden-light",
    title: "Garlands & Golden Light",
    subtitle: "A Tamil wedding, told in laughter",
    category: "wedding",
    excerpt:
      "Between the sacred fire and the jasmine garlands, the most beautiful moments were the ones nobody planned.",
    body: [
      "Some ceremonies are remembered for their grandeur. This one will be remembered for its laughter: the playful tug of a garland, a shared glance during the rituals, and a family that could not stop smiling.",
      "We stayed close and quiet, letting the day unfold on its own. The result is a story that feels exactly as it was lived, warm, unhurried and full of light.",
    ],
    cover: s.ceremonyLaughter,
    photos: [s.ceremonyLaughter, s.ceremonyMonochrome, s.ceremonyTriptych, s.brideMirror, s.brideGorgeous],
  },
  {
    slug: "a-portrait-of-love",
    title: "A Portrait of Love",
    subtitle: "Kadhal Oviyam: an engagement in amber and candlelight",
    category: "engagement",
    excerpt:
      "An evening of soft candlelight, deep colour and quiet promises, framed like a painting.",
    body: [
      "Engagements carry a particular kind of excitement: the nervous joy of beginning. We wanted these portraits to hold that feeling, painted in amber, teal and gold.",
      "From a dramatic silhouette on a studio backdrop to an unguarded embrace beneath a floral arch, every frame was composed to feel timeless rather than trendy.",
    ],
    cover: s.coupleSilhouette,
    photos: [s.coupleSilhouette, s.forehead, s.goldSofa, s.neonCorridor, s.hallway],
  },
  {
    slug: "the-bride-in-her-light",
    title: "The Bride, In Her Light",
    subtitle: "An editorial bridal portrait session",
    category: "wedding",
    excerpt:
      "Silk, spotlight and shadow. A bridal session shaped like the pages of a fashion editorial.",
    body: [
      "Every bride deserves to see herself the way the people who love her do. For this session we sculpted light deliberately: a crimson spotlight, a lavender glow, patterns that dance across the wall.",
      "The brief was simple. Make it feel like her, only more luminous.",
    ],
    cover: s.brideRed,
    photos: [s.brideRed, s.brideLavender, s.bridePattern, s.brideTree, s.brideMirror],
  },
  {
    slug: "the-royal-groom",
    title: "The Royal Groom",
    subtitle: "Black tie, monochrome and quiet confidence",
    category: "engagement",
    excerpt:
      "Grooms deserve their portraits too. Sharp tailoring, warm stage light and a little bit of swagger.",
    body: [
      "We often hear that grooms feel awkward in front of the camera. Our approach is to slow down, talk, and find the posture that feels natural, then light it like cinema.",
      "Monochrome for character, warm tones for the celebration. Both tell the truth about the man in the frame.",
    ],
    cover: s.groomRoyal,
    photos: [s.groomRoyal, s.groomWatch, s.groomStanding, s.groomSeated],
  },
];

export const findStory = (slug: string) => stories.find((story) => story.slug === slug);
