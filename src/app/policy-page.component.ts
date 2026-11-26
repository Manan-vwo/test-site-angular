import { Component, OnDestroy, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

/**
 * Policy summary / details page of an Angular SPA.
 * The banner's subtree changes every 2 s (Angular re-renders the clock text), and "Re-render banner"
 * destroys and re-creates it, the way Angular apps keep mutating campaign elements.
 */
@Component({
  selector: 'app-policy-page',
  template: `
    <h1>{{ title }}</h1>
    @if (showBanner()) {
      <section class="policy-banner ab-test-qf21456">
        <h2 class="banner-title">Original banner</h2>
        <p class="banner-updated">Updated {{ now() }}</p>
        <button type="button" class="ad-button">Learn more</button>
      </section>
    }
    <button type="button" class="rerender" (click)="rerender()">Re-render banner</button>
    <ul class="policy-list">
      @for (policy of policies(); track $index) {
        <li>{{ policy }}</li>
      }
    </ul>
  `,
})
export class PolicyPageComponent implements OnDestroy {
  readonly title = inject(ActivatedRoute).snapshot.data['title'] as string;
  readonly now = signal(new Date().toLocaleTimeString());
  readonly showBanner = signal(true);
  readonly policies = signal(['Auto policy 1001', 'Home policy 2002']);
  private readonly clock = setInterval(() => this.now.set(new Date().toLocaleTimeString()), 2000);

  rerender(): void {
    this.showBanner.set(false);
    setTimeout(() => this.showBanner.set(true));
    this.policies.update((list) => [...list].reverse());
  }

  ngOnDestroy(): void {
    clearInterval(this.clock);
  }
}
