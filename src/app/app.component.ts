import { Component, OnDestroy, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

interface Status {
  accountId: string;
  mode: string;
  zoneLoaded: boolean;
  vwoLoaded: boolean;
  vwoObserverFromZone: string;
  classListErrors: number;
}

/** Live status of the Zone.js / VWO observer setup, so a tester can read the result off the page. */
function readStatus(): Status {
  const test = window.__vwoTest;
  const nativeObserver = window.__zone_symbol__MutationObserver;
  const factory = window.Wingify?._?.mO;
  let vwoObserverFromZone = 'library not loaded';
  if (factory) {
    const probe = factory(() => undefined);
    vwoObserverFromZone = nativeObserver && !(probe instanceof nativeObserver) ? 'yes (Zone wrapper)' : 'no (native)';
    probe.disconnect();
  }
  return {
    accountId: test.accountId ? String(test.accountId) : 'missing: add ?id=<accountId>',
    mode: test.mode,
    zoneLoaded: !!nativeObserver,
    vwoLoaded: !!factory,
    vwoObserverFromZone,
    classListErrors: test.errors.filter((message) => message.includes('classList')).length,
  };
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav>
      <a routerLink="/policysummary" queryParamsHandling="preserve">Policy summary</a> |
      <a routerLink="/policydetails" queryParamsHandling="preserve">Policy details</a>
    </nav>
    <table class="status">
      <tr><th>Account</th><td>{{ status().accountId }}</td></tr>
      <tr><th>VWO load order</th><td>{{ status().mode }}</td></tr>
      <tr><th>Zone.js loaded</th><td>{{ status().zoneLoaded }}</td></tr>
      <tr><th>VWO library loaded</th><td>{{ status().vwoLoaded }}</td></tr>
      <tr><th>VWO observers built on Zone</th><td>{{ status().vwoObserverFromZone }}</td></tr>
      <tr><th>classList errors</th><td class="error-count">{{ status().classListErrors }}</td></tr>
    </table>
    <router-outlet />
  `,
})
export class AppComponent implements OnDestroy {
  readonly status = signal(readStatus());
  private readonly poll = setInterval(() => this.status.set(readStatus()), 1000);

  ngOnDestroy(): void {
    clearInterval(this.poll);
  }
}
