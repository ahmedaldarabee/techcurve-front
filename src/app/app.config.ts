import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { loaderInterceptor } from './core/interceptor/loader-interceptor';
// import { provideToastr } from 'ngx-toastr';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideClientHydration(),
    provideHttpClient(withInterceptors([loaderInterceptor])),
    // provideToastr({
    //   closeButton: true,
    //   positionClass: 'toast-bottom-left',
    //   countDuplicates: true,
    //   timeOut: 2500,
    //   progressBar: true,
    // })"node_modules/ngx-toastr/toastr.css"
  ]
};
