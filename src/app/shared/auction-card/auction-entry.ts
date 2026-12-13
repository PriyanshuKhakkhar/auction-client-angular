interface CatalogEntry {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface Auction extends CatalogEntry {
  kind: 'auction';
  location: string;
  lotCount: number;
  opensAt: number;
  closesAt: number;
}

export interface Lot extends CatalogEntry {
  kind: 'lot';
  auctionId: string;
  number: number;
  bid: number;
  estimate: string;
}

export type AuctionEntry = Auction | Lot;

export function auctionStatus(auction: Auction, now: number): 'Upcoming' | 'Live' | 'Closed' {
  if (now < auction.opensAt) return 'Upcoming';
  return now < auction.closesAt ? 'Live' : 'Closed';
}
