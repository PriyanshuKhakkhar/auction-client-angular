import { Component, input } from '@angular/core';

export type IconName =
  | 'arrow'
  | 'diagonal'
  | 'search'
  | 'menu'
  | 'close'
  | 'clock'
  | 'shield'
  | 'globe'
  | 'calendar'
  | 'gavel'
  | 'box'
  | 'chevron';

const paths: Record<IconName, string> = {
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M8 6h10v10',
  search: 'M21 21l-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  menu: 'M4 6h16M4 12h16M4 18h16',
  close: 'm6 6 12 12M18 6 6 18',
  clock: 'M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  shield: 'M12 22s7-3.5 7-10V5l-7-3-7 3v7c0 6.5 7 10 7 10Zm-3-10 2 2 4-4',
  globe:
    'M3 12h18m-9-9a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 0c2 2.4 3 5.4 3 9s-1 6.6-3 9c-2-2.4-3-5.4-3-9s1-6.6 3-9Z',
  calendar:
    'M8 3v4m8-4v4M4 10h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z',
  gavel: 'm10 13-6 6m0 0 1.5 1.5L12 14M7 8l6-6 5 5-6 6Zm6 6 6-6 2 2-6 6ZM3 22h11',
  box: 'M3 7l9-4 9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4m-9 4v10m-4.5-16 9 4',
  chevron: 'm9 18 6-6-6-6',
};

@Component({
  selector: 'app-icon',
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.65"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path [attr.d]="paths[name()]" />
    </svg>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        width: 1.2em;
        height: 1.2em;
        flex: none;
      }
      svg {
        width: 100%;
        height: 100%;
      }
    `,
  ],
})
export class Icon {
  readonly name = input.required<IconName>();
  protected readonly paths = paths;
}
