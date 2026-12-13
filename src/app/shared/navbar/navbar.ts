import { Component, ElementRef, output, signal, viewChild } from '@angular/core';
import { Icon } from '../icon/icon';

export type AccountAction = 'Login' | 'Register';

@Component({
  selector: 'app-navbar',
  imports: [Icon],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  readonly search = output<void>();
  readonly account = output<AccountAction>();
  protected readonly menuOpen = signal(false);
  private readonly menuToggle = viewChild.required<ElementRef<HTMLButtonElement>>('menuToggle');

  protected readonly links = [
    { label: 'Home', href: '#home' },
    { label: 'Auctions', href: '#auctions' },
    { label: 'Upcoming Auctions', href: '#upcoming' },
    { label: 'Sell with Us', href: '#sell' },
    { label: 'How It Works', href: '#how-it-works' },
  ];

  protected closeMenu(): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    this.menuToggle().nativeElement.focus();
  }

  protected openAccount(action: AccountAction): void {
    this.closeMenu();
    this.account.emit(action);
  }
}
