/**
 * ARQUIVO DE AMBIENTE DE DESENVOLVIMENTO (environment.ts)
 *
 * Para que serve:
 * Centraliza variáveis de configuração que mudam entre os modos de execução
 * (desenvolvimento vs. produção), como flags de debug, URLs de APIs etc.
 *
 * Como funciona no build:
 * Durante o desenvolvimento (`ng serve` / `npm start`), o Angular importa este arquivo.
 * Em builds de produção (`ng build` / `npm run build`), o `angular.json` usa a regra
 * `fileReplacements` para substituir automaticamente este arquivo por `environment.prod.ts`.
 */

// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  // Indica que o app está rodando em modo de desenvolvimento (habilita checagens extras do Angular e mensagens de debug).
  production: false
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
// (Opcional em dev) Filtra frames internos do Zone.js no stack trace para facilitar a leitura de erros.
