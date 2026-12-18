/**
 * CONFIGURAÇÃO GLOBAL DE TESTES (test-setup.ts)
 *
 * Para que serve:
 * Executado automaticamente antes dos testes unitários no Vitest (`ng test`).
 *
 * O que faz:
 * Cria um polyfill (simulação) de `window.matchMedia`, pois o ambiente `jsdom`
 * usado pelo Vitest não implementa essa API do navegador, e componentes do Ionic
 * (como `ion-menu` e `ion-split-pane`) a consultam durante a renderização.
 */
// Polyfills for running unit tests under jsdom (the default Vitest environment).
// Ionic components such as ion-menu and ion-split-pane query `window.matchMedia`,
// which jsdom does not implement.
if (!window.matchMedia) {
  window.matchMedia = (query: string): MediaQueryList =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => undefined,
      removeListener: () => undefined,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      dispatchEvent: () => false,
    }) as MediaQueryList;
}
