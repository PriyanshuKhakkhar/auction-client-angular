import { afterNextRender, Component, ElementRef, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../shared/icon/icon';

@Component({
  selector: 'app-login',
  imports: [Icon, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly heading = viewChild.required<ElementRef<HTMLHeadingElement>>('heading');

  protected readonly passwordVisible = signal(false);
  protected readonly previewComplete = signal(false);

  constructor() {
    afterNextRender(() => this.heading().nativeElement.focus());
  }

  protected previewSignIn(event: Event, form: HTMLFormElement): void {
    event.preventDefault();
    form.reset();
    this.passwordVisible.set(false);
    this.previewComplete.set(true);
  }
}
