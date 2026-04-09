import { bootstrapApplication } from '@angular/platform-browser';  // starts the Angular application using a standalone component (without NgModules).
import { provideHttpClient, withInterceptors } from '@angular/common/http';
/*provideHttpClient(): Registers Angular’s HttpClient service globally for making HTTP calls.
 withInterceptors: (Not used in this code, but imported) — used to register HTTP interceptors in a composable way in standalone APIs.*/
import { importProvidersFrom } from '@angular/core'; //import providers from traditional NgModules
import { ReactiveFormsModule } from '@angular/forms'; //Imports Angular’s module for reactive forms.
import { provideRouter } from '@angular/router'; //configure Angular’s router in the standalone environment.
import { routes } from './app/app.routes'; //Imports the route definitions
import { AuthInterceptor } from './app/auth.interceptor.service';
import { HTTP_INTERCEPTORS } from '@angular/common/http'; //Angular multi-provider token that allows you to register multiple HTTP interceptors.

import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent/* Starts the app using AppComponent as the root. */, {
  providers: [
    provideHttpClient(), //Registers Angular's HTTP capabilities to make calls.
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor, //Registers AuthInterceptor as an HTTP interceptor.
      multi: true
    },
    importProvidersFrom(ReactiveFormsModule),
    provideRouter(routes) //Configures the Angular router with the specified routes.
  ]

  /* 1. Load bootstrap module to load angular application standalone component. 2. Use providehhtp client for http calls and withinterceptors for 
  interceptor dependency. 3. Import Providers form use to for traditionnal ngmodules 4. Use Angular Routes in Standalone environment.*/
});