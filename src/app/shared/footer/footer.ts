import { Component, output } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-footer',
  imports: [Icon],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  readonly register = output<void>();
  protected readonly year = new Date().getFullYear();
}
