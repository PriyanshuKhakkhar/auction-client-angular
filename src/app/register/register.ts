import { formatDate } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../shared/icon/icon';

const steps = [
  { key: 'account', label: 'Account', title: 'Create your account' },
  { key: 'profile', label: 'Profile', title: 'Personal and address details' },
  { key: 'identity', label: 'Identity', title: 'Identity verification (KYC)' },
  { key: 'payouts', label: 'Payouts', title: 'Bank account for payouts' },
  { key: 'review', label: 'Review', title: 'Review your details' },
] as const;

type Step = (typeof steps)[number]['key'];

@Component({
  selector: 'app-register',
  imports: [Icon, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private readonly injector = inject(Injector);
  private readonly heading = viewChild.required<ElementRef<HTMLHeadingElement>>('stepHeading');

  protected readonly role = signal('buyer');
  protected readonly business = signal(false);
  protected readonly documentType = signal('');
  protected readonly showPassword = signal(false);
  protected readonly seller = computed(() => this.role() !== 'buyer');
  protected readonly steps = computed(() =>
    this.seller() ? steps : steps.filter(({ key }) => key !== 'payouts'),
  );
  protected readonly step = signal<Step>('account');
  protected readonly current = computed(() =>
    this.steps().findIndex(({ key }) => key === this.step()),
  );
  protected readonly today = formatDate(Date.now(), 'yyyy-MM-dd', 'en-US');
  protected readonly summary = signal<{ label: string; value: string }[]>([]);
  protected readonly complete = signal(false);

  constructor() {
    this.focusHeading();
  }

  protected goTo(step: Step): void {
    this.step.set(step);
    this.focusHeading();
  }

  protected advance(event: Event, form: HTMLFormElement): void {
    event.preventDefault();

    if (this.step() === 'review') {
      form.reset();
      this.summary.set([]);
      this.showPassword.set(false);
      this.complete.set(true);
      this.focusHeading();
      return;
    }

    if (
      (this.step() === 'account' &&
        !this.confirmMatches(
          form,
          'register-password',
          'register-confirm-password',
          'Passwords',
        )) ||
      (this.step() === 'payouts' &&
        !this.confirmMatches(
          form,
          'register-bank-number',
          'register-confirm-bank',
          'Account numbers',
        ))
    ) {
      return;
    }

    const next = this.steps()[this.current() + 1].key;
    if (next === 'review') {
      this.updateSummary(form);
    }
    this.showPassword.set(false);
    this.goTo(next);
  }

  protected checkDocument(input: HTMLInputElement): void {
    const file = input.files?.[0];
    input.setCustomValidity('');
    if (!file) return;

    if (!/\.(pdf|jpe?g|png)$/i.test(file.name) || file.size === 0 || file.size > 5 * 1024 * 1024) {
      input.setCustomValidity('Choose a non-empty PDF, JPG or PNG file up to 5 MB.');
      input.reportValidity();
    }
  }

  protected changeDocumentType(type: string, form: HTMLFormElement): void {
    this.documentType.set(type);
    for (const input of form.querySelectorAll<HTMLInputElement>(
      '#register-id-front, #register-id-back',
    )) {
      input.value = '';
      input.setCustomValidity('');
    }
  }

  private updateSummary(form: HTMLFormElement): void {
    const value = (id: string) =>
      form.querySelector<HTMLInputElement | HTMLSelectElement>(`#register-${id}`)?.value.trim() ??
      '';
    const masked = (id: string) => `•••• ${value(id).slice(-4)}`;

    const details = [
      { label: 'Full legal name', value: value('name') },
      { label: 'Email address', value: value('email') },
      { label: 'Account type', value: this.business() ? 'Business' : 'Individual' },
      {
        label: 'Address',
        value: ['street', 'address-extra', 'city', 'region', 'postal', 'country']
          .map(value)
          .filter(Boolean)
          .join(', '),
      },
      { label: 'Government ID', value: `${value('document-type')} · ${masked('document-number')}` },
    ];
    if (this.business()) {
      details.push({ label: 'Company', value: value('company') });
    }
    if (this.seller()) {
      details.push({
        label: 'Payout account',
        value: `${value('bank-name')} · ${masked('bank-number')}`,
      });
    }
    this.summary.set(details);
  }

  private confirmMatches(
    form: HTMLFormElement,
    fieldId: string,
    confirmId: string,
    label: string,
  ): boolean {
    const field = form.querySelector<HTMLInputElement>(`#${fieldId}`)!;
    const confirmation = form.querySelector<HTMLInputElement>(`#${confirmId}`)!;
    confirmation.setCustomValidity(
      field.value === confirmation.value ? '' : `${label} must match.`,
    );
    return confirmation.reportValidity();
  }

  private focusHeading(): void {
    afterNextRender(() => this.heading().nativeElement.focus(), { injector: this.injector });
  }
}
