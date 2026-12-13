import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { Icon } from '../icon/icon';
import { AuctionEntry, auctionStatus } from './auction-entry';

@Component({
  selector: 'app-auction-card',
  imports: [CurrencyPipe, DatePipe, Icon],
  templateUrl: './auction-card.html',
  styleUrl: './auction-card.scss',
})
export class AuctionCard {
  readonly entry = input.required<AuctionEntry>();
  readonly now = input.required<number>();
  readonly showCountdown = input(false);
  readonly auctionTitle = input<string>();
  readonly select = output<AuctionEntry>();

  protected readonly status = computed(() => {
    const entry = this.entry();
    return entry.kind === 'auction' ? auctionStatus(entry, this.now()) : null;
  });

  protected readonly remaining = computed(() => {
    const entry = this.entry();
    if (entry.kind !== 'auction' || !this.showCountdown() || this.status() !== 'Live') return '';

    const seconds = Math.ceil((entry.closesAt - this.now()) / 1000);
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${days ? days + 'd ' : ''}${hours}h ${minutes}m ${String(seconds % 60).padStart(2, '0')}s`;
  });
}
