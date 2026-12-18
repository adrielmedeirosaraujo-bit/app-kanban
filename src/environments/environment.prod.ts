/**
 * ARQUIVO DE AMBIENTE DE PRODUÇÃO (environment.prod.ts)
 *
 * Para que serve:
 * Define as configurações usadas quando o aplicativo é compilado para produção
 * (ex.: `npm run build` / `ng build --configuration production`).
 *
 * Como funciona:
 * O `angular.json` substitui `environment.ts` por este arquivo via `fileReplacements`,
 * sem que os componentes ou serviços precisem mudar o caminho do `import`.
 */
export const environment = {
  // `true` ativa otimizações de produção do Angular (como tree-shaking mais agressivo e desativação de verificações de dev).
  production: true
};
