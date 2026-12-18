/**
 * MODELOS DE DADOS DO KANBAN (task.model.ts)
 *
 * Para que serve:
 * Define os contratos de tipo (interfaces e tipos literais) que representam uma
 * tarefa e seus subitens em todo o aplicativo (serviços, páginas e componentes).
 * Como o TypeScript está em modo `strict`, esses tipos garantem segurança em tempo
 * de compilação e evitam estados inválidos.
 */

/**
 * Union type literal com os 3 estágios possíveis de uma tarefa no Kanban.
 *
 * Por que usar union type e não `enum` ou `string`:
 * 1) Limita estritamente aos valores `'todo'`, `'doing'` ou `'done'` (qualquer outro gera erro de compilação).
 * 2) Não gera código JavaScript extra no bundle (ao contrário de `enum`).
 * 3) Permite que `Record<TaskStatus, ...>` obrigue a mapear todos os 3 status.
 */
export type TaskStatus = 'todo' | 'doing' | 'done';

/**
 * Estrutura principal de uma tarefa do Kanban.
 * Campos com `?` são opcionais (podem ser `undefined` ou omitidos).
 */
export interface Task {
  id: string; // UUID gerado no momento da criação (`crypto.randomUUID()` no TaskService)
  title: string; // Título obrigatório da tarefa (validado no formulário)
  description?: string; // Descrição que aparece abaixo do título no card
  observations?: string; // Observações com o ícone de balão (exibidas fora da coluna 'done')
  comments?: string; // Comentários que aparecem na caixa amarela (exibidos apenas na coluna 'doing')
  dueDate?: string; // Data de entrega (ISO string ou 'YYYY-MM-DD' vinda do input type="date")
  status: TaskStatus; // Estágio atual no Kanban ('todo' | 'doing' | 'done')
  checklist?: CheckItem[]; // Apenas para tasks com status 'done' (inicializado como [] em moveTask)
  createdAt: string; // ISO string — data/hora de criação, útil para ordenação futura
  updatedAt: string; // ISO string — controle de auditoria (atualizado em todo edit/move)
}

/**
 * Representa um item individual da lista de verificação (checklist) de uma tarefa concluída.
 * Usado pelos métodos de checklist da `DonePage` (nota: ainda não exibido no HTML atual).
 */
export interface CheckItem {
  id: string; // Identificador único do item (UUID)
  label: string; // Texto descritivo do item do checklist
  checked: boolean; // Indica se o item foi marcado (`true`) ou não (`false`)
}
