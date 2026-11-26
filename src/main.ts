import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// Polyfills (Zone.js) have run by now, so in the default "late" mode VWO starts on a Zone-patched MutationObserver.
window.__loadVwo(false);

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
