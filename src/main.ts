/**
 * PONTO DE ENTRADA DA APLICAÇÃO (main.ts)
 *
 * Para que serve:
 * É o primeiro arquivo TypeScript executado quando o app carrega no navegador ou WebView.
 * Ele inicializa o Angular usando a estratégia baseada em `NgModule` (e não `bootstrapApplication`,
 * que seria usada caso o projeto fosse standalone).
 */
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';

// Faz o bootstrap (inicialização) do módulo raiz `AppModule` e loga eventuais erros fatais de startup.
platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.log(err));
