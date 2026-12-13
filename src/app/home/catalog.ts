import { Auction, Lot } from '../shared/auction-card/auction-entry';

export const categories = [
  { title: 'Fine Art', image: 'art' },
  { title: 'Watches', image: 'watch' },
  { title: 'Jewelry', image: 'jewelry' },
  { title: 'Design', image: 'design' },
  { title: 'Collector Cars', image: 'car' },
  { title: 'Luxury Fashion', image: 'handbag' },
];

const hour = 60 * 60 * 1000;
const day = 24 * hour;

// The preview calendar is relative to the session so live and upcoming examples are always available.
export function createAuctions(now: number): Auction[] {
  return [
    {
      kind: 'auction',
      id: 'modern-art',
      title: 'Modern & Contemporary Art',
      category: 'Fine Art',
      image: 'art',
      location: 'New York',
      lotCount: 42,
      opensAt: now - day,
      closesAt: now + 2 * day + 8 * hour,
      description:
        'Explore postwar abstraction, works on paper, and paintings from private collections. Highlights include a pair of mid-century color studies and a textured coastal composition.',
    },
    {
      kind: 'auction',
      id: 'fine-watches',
      title: 'The Fine Watch Sale',
      category: 'Watches',
      image: 'watch',
      location: 'Geneva',
      lotCount: 36,
      opensAt: now - day,
      closesAt: now + 8 * hour + 24 * 60_000,
      description:
        'A selection for watch collectors, from utilitarian steel chronographs to finely proportioned gold dress watches.',
    },
    {
      kind: 'auction',
      id: 'fine-jewels',
      title: 'Magnificent Jewels',
      category: 'Jewelry',
      image: 'jewelry',
      location: 'London',
      lotCount: 28,
      opensAt: now + 7 * day,
      closesAt: now + 14 * day,
      description:
        'Period and contemporary jewelry featuring colored gemstones, sculptural goldwork, and an emerald and diamond ring.',
    },
    {
      kind: 'auction',
      id: 'objects-of-design',
      title: 'Objects of Design',
      category: 'Design',
      image: 'design',
      location: 'Copenhagen',
      lotCount: 54,
      opensAt: now - day,
      closesAt: now + 4 * hour + 16 * 60_000,
      description:
        'Studio ceramics, collectible lighting, and furniture from the twentieth century, chosen for their materials and form.',
    },
    {
      kind: 'auction',
      id: 'modern-classics',
      title: 'Modern Classics',
      category: 'Collector Cars',
      image: 'car',
      location: 'Paris',
      lotCount: 18,
      opensAt: now + 12 * day,
      closesAt: now + 19 * day,
      description:
        'European touring cars and sports coupes, with an emphasis on provenance, period details, and original finishes.',
    },
    {
      kind: 'auction',
      id: 'handbag-edit',
      title: 'The Handbag Edit',
      category: 'Luxury Fashion',
      image: 'handbag',
      location: 'London',
      lotCount: 31,
      opensAt: now + 16 * day,
      closesAt: now + 23 * day,
      description:
        'A selection of structured leather handbags, evening pieces, and collectible accessories.',
    },
    {
      kind: 'auction',
      id: 'collector-edit',
      title: 'The Collector’s Edit',
      category: 'Design',
      image: 'porcelain',
      location: 'London',
      lotCount: 24,
      opensAt: now - day,
      closesAt: now + 5 * day + 3 * hour,
      description:
        'Decorative arts for the modern collection, led by a lidded blue-and-white porcelain jar with a painted peony motif.',
    },
  ];
}

export const lots: Lot[] = [
  {
    kind: 'lot',
    id: 'moon-vase',
    title: 'Ribbed Stoneware Moon Vase',
    category: 'Design',
    image: 'moon-vase',
    auctionId: 'objects-of-design',
    number: 18,
    bid: 850,
    estimate: '$1,000–$1,500',
    description:
      'A hand-thrown, buff-glazed stoneware vessel with a ribbed shoulder and narrow mouth. Mid-twentieth century, 27 cm high.',
  },
  {
    kind: 'lot',
    id: 'gold-watch',
    title: 'Art Deco Gold Dress Watch',
    category: 'Watches',
    image: 'gold-watch',
    auctionId: 'fine-watches',
    number: 7,
    bid: 3200,
    estimate: '$3,500–$5,000',
    description:
      'A rectangular 18k yellow gold case with an applied numeral dial and a brown leather strap. Manual-wind movement, circa 1940.',
  },
  {
    kind: 'lot',
    id: 'study-no-4',
    title: 'Ochre Study No. 4',
    category: 'Fine Art',
    image: 'art-study',
    auctionId: 'modern-art',
    number: 23,
    bid: 4600,
    estimate: '$5,000–$7,000',
    description:
      'Oil on canvas with thickly worked passages of ochre and ivory. Signed and dated 1964 on the reverse, 61 × 51 cm.',
  },
];
