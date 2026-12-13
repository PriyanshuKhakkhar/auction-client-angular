import { CurrencyPipe, DatePipe } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { AuctionCard } from '../shared/auction-card/auction-card';
import { Auction, AuctionEntry, Lot, auctionStatus } from '../shared/auction-card/auction-entry';
import { Footer } from '../shared/footer/footer';
import { Icon, IconName } from '../shared/icon/icon';
import { AccountAction, Navbar } from '../shared/navbar/navbar';
import { categories, createAuctions, lots } from './catalog';

type CatalogView = { kind: 'catalog'; title: string; entries: AuctionEntry[]; search: boolean };
type Overlay =
  | CatalogView
  | { kind: 'detail'; entry: AuctionEntry }
  | { kind: 'account'; action: AccountAction }
  | { kind: 'consign' };

@Component({
  selector: 'app-home',
  imports: [AuctionCard, CurrencyPipe, DatePipe, Footer, Icon, Navbar],
  templateUrl: './home.html',
  styleUrls: ['./hero.scss', './home.scss', './catalog-dialog.scss'],
})
export class Home {
  private readonly injector = inject(Injector);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('catalogDialog');
  private readonly auctions = createAuctions(Date.now());

  protected readonly now = signal(Date.now());
  protected readonly featured = this.auctions.slice(0, 3);
  protected readonly live = computed(() =>
    this.auctions
      .filter((auction) => auctionStatus(auction, this.now()) === 'Live')
      .sort((a, b) => a.closesAt - b.closesAt),
  );
  protected readonly upcoming = computed(() =>
    this.auctions.filter((auction) => auctionStatus(auction, this.now()) === 'Upcoming'),
  );
  protected readonly heroAuction = this.auctions[6];
  protected readonly categories = categories;
  protected readonly lots = lots;
  protected readonly overlay = signal<Overlay | null>(null);
  protected readonly query = signal('');
  private catalogView: CatalogView | null = null;

  protected readonly results = computed(() => {
    const view = this.overlay();
    if (view?.kind !== 'catalog') return [];
    const query = this.query().trim().toLowerCase();
    return view.entries.filter((entry) =>
      `${entry.title} ${entry.category} ${entry.description}`.toLowerCase().includes(query),
    );
  });

  protected readonly dialogTitle = computed(() => {
    const view = this.overlay();
    switch (view?.kind) {
      case 'catalog':
        return view.title;
      case 'detail':
        return view.entry.title;
      case 'account':
        return view.action === 'Register' ? 'Register to bid' : 'Login';
      case 'consign':
        return 'Consigning with Priyanshu';
      default:
        return '';
    }
  });

  protected readonly guide: { icon: IconName; title: string; description: string }[] = [
    {
      icon: 'search',
      title: 'Find your next piece',
      description: 'Browse auction catalogs and compare estimates, descriptions, and sale dates.',
    },
    {
      icon: 'gavel',
      title: 'Register and bid',
      description:
        'Register for a sale, decide your maximum bid, and follow the auction as it unfolds.',
    },
    {
      icon: 'box',
      title: 'Bring it home',
      description:
        'If you win, arrange collection or delivery with the auction house after payment.',
    },
  ];

  constructor() {
    const clock = setInterval(() => this.now.set(Date.now()), 1000);
    inject(DestroyRef).onDestroy(() => clearInterval(clock));
  }

  protected showCatalog(): void {
    this.openCatalog('Search the catalog', [...this.auctions, ...lots], true);
  }

  protected showAuctions(title: string, entries: AuctionEntry[] = this.auctions): void {
    this.openCatalog(title, entries);
  }

  protected showCategory(category: string): void {
    this.openCatalog(
      category,
      [...this.auctions, ...lots].filter((entry) => entry.category === category),
    );
  }

  protected showEntry(entry: AuctionEntry): void {
    this.open({ kind: 'detail', entry });
  }

  protected showAccount(action: AccountAction): void {
    this.open({ kind: 'account', action });
  }

  protected showConsignment(): void {
    this.open({ kind: 'consign' });
  }

  protected backToResults(): void {
    if (this.catalogView) this.open(this.catalogView);
  }

  protected hasCatalog(): boolean {
    return this.catalogView !== null;
  }

  protected auctionFor(id: string): Auction | undefined {
    return this.auctions.find((auction) => auction.id === id);
  }

  protected relatedLots(auction: Auction): Lot[] {
    return lots.filter((lot) => lot.auctionId === auction.id);
  }

  protected readonly status = auctionStatus;

  protected clearDialog(): void {
    this.overlay.set(null);
    this.catalogView = null;
  }

  private openCatalog(title: string, entries: AuctionEntry[], search = false): void {
    this.query.set('');
    this.catalogView = { kind: 'catalog', title, entries, search };
    this.open(this.catalogView);
  }

  private open(view: Overlay): void {
    this.overlay.set(view);
    afterNextRender(
      () => {
        const dialog = this.dialog().nativeElement;
        const focus =
          dialog.querySelector<HTMLElement>('[data-dialog-focus]') ?? dialog.querySelector('h2');
        if (!dialog.open) dialog.showModal();
        dialog.scrollTop = 0;
        focus?.focus();
      },
      { injector: this.injector },
    );
  }
}
