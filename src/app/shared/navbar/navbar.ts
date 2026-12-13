import { Component, ElementRef, output, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-navbar',
  imports: [Icon, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  readonly search = output<void>();
  readonly register = output<void>();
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

  protected openRegistration(): void {
    this.closeMenu();
    this.register.emit();
  }
}
