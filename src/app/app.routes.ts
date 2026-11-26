import { Routes } from '@angular/router';
import { PolicyPageComponent } from './policy-page.component';

export const routes: Routes = [
  { path: 'policysummary', component: PolicyPageComponent, data: { title: 'Policy summary' } },
  { path: 'policydetails', component: PolicyPageComponent, data: { title: 'Policy details' } },
  { path: '**', redirectTo: 'policysummary' },
];
