import {ApplicationConfig, provideBrowserGlobalErrorListeners} from '@angular/core';
import {provideRouter, withInMemoryScrolling} from '@angular/router';
import {provideHttpClient, withInterceptors} from '@angular/common/http';
import {routes} from './app.routes';
import {authInterceptor} from './interceptors/auth.interceptor';
import {provideOptimus} from '@openng/optimus-ui/config';
import {definePreset} from '@openng/optimus-ui-themes';
import Aura from '@openng/optimus-ui-themes/aura';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withInMemoryScrolling({anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled'})),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideOptimus({
      unstyled: false,
      theme: {
        preset: definePreset(Aura, {
          semantic: {
            primary: {
              50: '#D5EEE6',
              100: '#BEDDD2',
              200: '#A6CCBF',
              300: '#8EBBAB',
              400: '#5F9885',
              500: '#2F765E',
              600: '#005538',
              700: '#00432C',
              800: '#003221',
              900: '#002216'
            },
            colorScheme: {
              light: {
                surface: {
                  0: '#FFFFFF',
                  50: '#F9FAFB',
                  100: '#F3FAF6',
                  200: '#E6ECEA',
                  300: '#D1DBDA',
                  400: '#9CABAF',
                  500: '#6B7A80',
                  600: '#4B5D63',
                  700: '#374951',
                  800: '#1F2F37',
                  900: '#111E27',
                  950: '#031112'
                }
              }
            }
          }
        }),
        options: {
          // https://primeng.org/tailwind#darkmode
          // https://primeng.org/theming/styled#darkmode
          darkModeSelector: '.app-dark'
        }
      },
      translation: {},
    }),
  ]
};
