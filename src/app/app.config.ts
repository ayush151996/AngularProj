import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes)]
};


/* 
ApplicationConfig - Configure options for standalone Angular apps.
provideZoneChangeDetection - handles zone-based change detection (used for performance tuning) - automatically detect when data changes .
eventCoalescing: true tells Angular to batch DOM events together before triggering change detection. 
 */