/**
 * SERVIÇO DE PERSISTÊNCIA LOCAL (storage.service.ts)
 *
 * Para que serve:
 * É a camada fina de acesso ao armazenamento local do dispositivo (arquitetura offline-first,
 * sem servidor), encapsulando a API do plugin `@capacitor/preferences`.
 *
 * Como funciona por plataforma:
 * - Android: grava em `SharedPreferences`
 * - iOS: grava em `UserDefaults`
 * - Navegador (Web): grava em `localStorage`
 *
 * Por que isolar em um serviço:
 * Se no futuro o app passar a sincronizar com nuvem (Firebase/Supabase) ou outro banco,
 * basta alterar este serviço sem mexer nas páginas.
 */

import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

// `providedIn: 'root'` registra o serviço como singleton global (uma única instância no app inteiro).
@Injectable({ providedIn: 'root' })
export class StorageService {
  constructor() {}

  /**
   * Método legado mantido para compatibilidade com o `AppComponent.ngOnInit()`.
   * O plugin `@capacitor/preferences` não precisa de inicialização prévia (diferente de
   * bibliotecas antigas como `@ionic/storage`, que exigiam chamar `.create()`).
   */
  async init() {
    // Preferences does not need initialization
  }

  /**
   * Lê um valor armazenado pela chave `key` e o converte de string JSON para o tipo genérico `T`.
   * Retorna `Promise<T | null>` porque a API nativa do Capacitor é assíncrona.
   *
   * @param key Nome da chave no armazenamento (ex.: `'kanban_tasks'`)
   * @returns O objeto convertido para `T`, ou `null` caso não exista dado ou o JSON esteja corrompido.
   */
  async get<T>(key: string): Promise<T | null> {
    // Busca o par { value } no Preferences; `value` vem como `string | null`.
    const { value } = await Preferences.get({ key });
    if (!value) return null; // Primeira execução ou chave vazia

    // `try/catch` protege o app contra quebra caso o JSON salvo esteja inválido/corrompido.
    try {
      return JSON.parse(value) as T;
    } catch {
      return null;
    }
  }

  /**
   * Serializa qualquer valor (`unknown`) em string JSON e grava na chave `key`.
   *
   * @param key Nome da chave no armazenamento
   * @param value Dados que serão convertidos com `JSON.stringify` e salvos localmente
   */
  
  async set(key: string, value: unknown): Promise<void> {
    const stringValue = JSON.stringify(value);
    await Preferences.set({ key, value: stringValue });
  }
}
