# 📋 Kanban App

> Aplicativo móvel e web para gestão ágil de tarefas e produtividade pessoal no formato Kanban, desenvolvido com **Ionic Framework**, **Angular 22** e **Capacitor 8**.

<p align="center">
  <img src="https://img.shields.io/badge/Angular-22.0.1-DD0031?style=for-the-badge&logo=angular&logoColor=white" alt="Angular 22" />
  <img src="https://img.shields.io/badge/Ionic-9.0.0-3880FF?style=for-the-badge&logo=ionic&logoColor=white" alt="Ionic 9" />
  <img src="https://img.shields.io/badge/Capacitor-8.5.1-119EFF?style=for-the-badge&logo=capacitor&logoColor=white" alt="Capacitor 8" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/RxJS-7.8-B7178C?style=for-the-badge&logo=reactivex&logoColor=white" alt="RxJS" />
  <img src="https://img.shields.io/badge/Plataformas-Android%20%7C%20iOS%20%7C%20Web-brightgreen?style=for-the-badge" alt="Multiplataforma" />
  <img src="https://img.shields.io/badge/Status-Concluído-success?style=for-the-badge" alt="Status" />
</p>

---

## 📌 Sumário

1. [Sobre o Projeto](#-sobre-o-projeto)
2. [Principais Funcionalidades](#-principais-funcionalidades)
3. [Fluxo do Kanban](#-fluxo-do-kanban)
4. [Tecnologias Utilizadas](#-tecnologias-utilizadas)
5. [Arquitetura e Estrutura de Pastas](#-arquitetura-e-estrutura-de-pastas)
6. [Modelo de Dados](#-modelo-de-dados)
7. [Pré-requisitos](#-pré-requisitos)
8. [Como Executar o Projeto](#-como-executar-o-projeto)
   - [Execução na Web (Desenvolvimento)](#1-execução-na-web-desenvolvimento)
   - [Execução em Dispositivos Móveis (Android / iOS)](#2-execução-em-dispositivos-móveis-android--ios)
9. [Scripts Disponíveis](#-scripts-disponíveis)
10. [Persistência de Dados (Offline-First)](#-persistência-de-dados-offline-first)
11. [Roadmap & Melhorias Futuras](#-roadmap--melhorias-futuras)
12. [Licença](#-licença)

---

## 📖 Sobre o Projeto

O **Kanban App** é uma solução híbrida para organização de tarefas diárias baseada na consagrada metodologia visual **Kanban**. Projetado com foco em usabilidade móvel (*mobile-first*), o app oferece uma experiência fluida através de navegação por abas (*tabs*), cards visuais intuitivos e persistência local, permitindo que o usuário gerencie suas prioridades mesmo sem conexão com a internet.

### Destaques:
- **Offline-First:** Armazenamento local persistente utilizando o `@capacitor/preferences`.
- **Experiência Nativa:** Compilável para Android e iOS via Capacitor, aproveitando recursos de hardware como haptics e ajuste de status bar.
- **Design Moderno:** Interface limpa com paleta de cores semântica para cada estágio (Azul para *A Fazer*, Amarelo para *Fazendo* e Verde para *Concluído*).
- **Código Reativo:** Gerenciamento de estado reativo com **RxJS** e `BehaviorSubject`.

---

## ✨ Principais Funcionalidades

- [x] **Navegação por Abas (Tab Navigation):**
  - **📋 A Fazer (To Do):** Centralização de novas ideias e demandas pendentes.
  - **🔄 Fazendo (Doing):** Acompanhamento ativo de atividades em execução, com suporte a anotações e comentários de progresso.
  - **✅ Feito (Done):** Histórico de tarefas concluídas com data e confirmação visual.

- [x] **CRUD Completo de Tarefas:**
  - **Criação:** Modal com validações reativas (título obrigatório com limite de caracteres, descrição, observações, comentários e data prevista).
  - **Edição:** Alteração rápida de informações existentes via menu contextual (*Action Sheet*).
  - **Exclusão:** Remoção de itens com ação destrutiva sinalizada.

- [x] **Transição Rápida de Estados:**
  - Botão de avanço rápido em cada card (`A Fazer` ➔ `Fazendo` ➔ `Feito`).
  - Atualização automática de datas de auditoria (`updatedAt`) e inicialização de checklist para tarefas concluídas.

- [x] **Feedback Visual & Contadores:**
  - Totalizadores dinâmicos no cabeçalho de cada coluna (ex: *"X tarefas"*).
  - Estados vazios informativos (*empty states*) quando não há itens na lista.
  - Banners contextuais com orientações para o usuário.

---

## 🔄 Fluxo do Kanban

O ciclo de vida de uma tarefa segue a transição visual abaixo:

```mermaid
flowchart LR
    A["📋 A Fazer (todo)"] -->|Mover para Fazendo| B["🔄 Fazendo (doing)"]
    B -->|Mover para Concluído| C["✅ Feito (done)"]
    
    subgraph Ações
        D["➕ Nova Tarefa"] -.-> A
        E["✏️ Editar Tarefa"] -.-> A & B & C
        F["🗑️ Excluir Tarefa"] -.-> A & B & C
    end
```

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Função / Utilização |
| :--- | :---: | :--- |
| **[Angular](https://angular.dev/)** | `22.0.1` | Framework SPA principal e arquitetura de componentes |
| **[Ionic Framework](https://ionicframework.com/)** | `9.0.0` | Componentes de interface móvel e temas |
| **[Capacitor](https://capacitorjs.com/)** | `8.5.1` | Ponte para compilação nativa (Android & iOS) e plugins de dispositivo |
| **[@capacitor/preferences](https://capacitorjs.com/docs/apis/preferences)** | `8.0.1` | Persistência chave-valor de dados no dispositivo (*Offline-First*) |
| **[TypeScript](https://www.typescriptlang.org/)** | `~6.0.0` | Superset tipado para segurança e manutenibilidade do código |
| **[RxJS](https://rxjs.dev/)** | `~7.8.0` | Programação reativa e gerenciamento de estado assíncrono |
| **[SCSS / Sass](https://sass-lang.com/)** | - | Estilização modular com variáveis temáticas customizadas |
| **[Vitest](https://vitest.dev/)** | `^4.0.8` | Suíte de testes unitários rápidos |
| **[ESLint](https://eslint.org/)** | `^9.16.0` | Padronização e análise estática de código |

---

## 📂 Arquitetura e Estrutura de Pastas

A estrutura segue as melhores práticas da comunidade Angular/Ionic, com separação clara de responsabilidades:

```text
app-kanban/
├── android/                    # Projeto nativo gerado pelo Capacitor para Android
├── ios/                        # Projeto nativo gerado pelo Capacitor para iOS
├── src/
│   ├── app/
│   │   ├── models/             # Interfaces e tipos de dados TypeScript
│   │   │   └── task.model.ts   # Modelo Task, TaskStatus e CheckItem
│   │   ├── pages/              # Páginas/Views do aplicativo (Lazy Loaded)
│   │   │   ├── todo/           # Aba 'A Fazer'
│   │   │   ├── doing/          # Aba 'Fazendo'
│   │   │   └── done/           # Aba 'Feito'
│   │   ├── services/           # Regras de negócio e comunicação com storage
│   │   │   ├── storage.service.ts # Abstração do Capacitor Preferences
│   │   │   └── task.service.ts    # Gerenciamento de estado (RxJS BehaviorSubjects)
│   │   ├── shared/             # Componentes, pipes e diretivas compartilhados
│   │   │   ├── components/
│   │   │   │   ├── task-card/       # Card individual de exibição de tarefa
│   │   │   │   └── task-form-modal/ # Formulário modal de cadastro e edição
│   │   │   └── shared.module.ts
│   │   ├── tabs/               # Estrutura base de navegação por abas
│   │   ├── app-routing.module.ts
│   │   ├── app.component.ts
│   │   └── app.module.ts
│   ├── assets/                 # Ícones, imagens e recursos estáticos
│   ├── environments/           # Configurações de ambiente (dev / prod)
│   ├── theme/
│   │   └── variables.scss      # Paleta de cores e variáveis CSS do tema
│   ├── global.scss             # Estilos globais da aplicação
│   ├── index.html              # Ponto de entrada HTML
│   └── main.ts                 # Bootstrap da aplicação Angular
├── angular.json                # Configuração do Angular CLI
├── capacitor.config.ts         # Configuração de ID e diretórios do Capacitor
├── ionic.config.json           # Configuração de projeto do Ionic CLI
└── package.json                # Dependências e scripts do projeto
```

---

## 🧱 Modelo de Dados

O modelo central da aplicação está estruturado em [`src/app/models/task.model.ts`](file:///C:/Users/vanic/OneDrive/Documentos/app-kanban/src/app/models/task.model.ts):

```typescript
export type TaskStatus = 'todo' | 'doing' | 'done';

export interface Task {
  id: string;             // UUID único gerado automaticamente
  title: string;          // Título da tarefa (obrigatório, máx. 100 caracteres)
  description?: string;   // Detalhamento do que precisa ser feito
  observations?: string;  // Anotações complementares
  comments?: string;      // Comentários de progresso (exibidos no card 'doing')
  dueDate?: string;       // Data limite ou data de entrega (ISO string)
  status: TaskStatus;     // 'todo' | 'doing' | 'done'
  checklist?: CheckItem[];// Itens de checagem opcionais
  createdAt: string;      // Timestamp ISO de criação
  updatedAt: string;      // Timestamp ISO da última alteração
}
```

---

## 📋 Pré-requisitos

Antes de iniciar, certifique-se de possuir em seu ambiente:

- **[Node.js](https://nodejs.org/)**: Versão `20.x` ou superior (recomendado LTS)
- **[NPM](https://www.npmjs.com/)** ou **[PNPM](https://pnpm.io/)**
- **[Angular CLI](https://angular.dev/tools/cli)** (opcional para comandos `ng` globais):
  ```bash
  npm install -g @angular/cli
  ```
- **[Ionic CLI](https://ionicframework.com/docs/cli)** (opcional para comandos `ionic` globais):
  ```bash
  npm install -g @ionic/cli
  ```

### Para Compilação Mobile:
- **Android:** [Android Studio](https://developer.android.com/studio) configurado com Android SDK (API 34+) e JDK 17+.
- **iOS (somente macOS):** [Xcode](https://developer.apple.com/xcode/) 15+ e CocoaPods instalados.

---

## 🚀 Como Executar o Projeto

### 1. Clonar e Instalar Dependências

Abra o terminal e acesse a pasta do projeto:

```bash
cd C:\Users\vanic\OneDrive\Documentos\app-kanban

# Instalar as dependências do projeto
npm install
```

### 2. Execução na Web (Desenvolvimento)

Para rodar a aplicação no navegador em modo de desenvolvimento com *Hot Reload*:

```bash
# Via npm script padrão (Angular CLI)
npm start

# Ou via Ionic CLI (com visualização mobile lado a lado se desejar)
ionic serve
```

Acesse o endereço exibido no terminal, geralmente:
👉 **`http://localhost:4200`** ou **`http://localhost:8100`**

---

### 3. Execução em Dispositivos Móveis (Android / iOS)

O projeto já contém os targets nativos configurados através do **Capacitor**.

#### Passo A: Compilar a aplicação Web
Sempre que fizer alterações no código TypeScript/HTML/SCSS e desejar testar no dispositivo nativo, gere o build de produção:

```bash
npm run build
```

#### Passo B: Sincronizar com as plataformas nativas
Copie os arquivos de build (`www/`) e atualize os plugins do Capacitor:

```bash
npx cap sync
```

#### Passo C: Abrir no IDE Nativo

- **Para Android:**
  ```bash
  npx cap open android
  ```
  *O Android Studio será aberto. Conecte um aparelho via depuração USB ou inicie um emulador (AVD) e clique no botão **Run** (`Shift + F10`).*

- **Para iOS (macOS):**
  ```bash
  npx cap open ios
  ```
  *O Xcode será aberto. Selecione o simulador ou dispositivo físico e pressione **Cmd + R** para executar.*

---

## 📜 Scripts Disponíveis

No arquivo `package.json`, você encontrará os seguintes atalhos:

| Comando | Descrição |
| :--- | :--- |
| `npm start` | Inicia o servidor de desenvolvimento Angular em `localhost:4200` |
| `npm run build` | Compila o projeto para o diretório `www/` otimizado para produção |
| `npm run watch` | Compila continuamente em modo de desenvolvimento observando alterações |
| `npm run test` | Executa a suíte de testes unitários com Vitest |
| `npm run lint` | Executa a análise estática e verificação de regras de código com ESLint |

---

## 💾 Persistência de Dados (Offline-First)

A aplicação adota o padrão **Offline-First**:
1. Toda criação, edição ou transição de tarefas é refletida no estado reativo em memória (`TaskService`).
2. Imediatamente após a alteração, os dados são serializados e persistidos localmente via [`StorageService`](file:///C:/Users/vanic/OneDrive/Documentos/app-kanban/src/app/services/storage.service.ts) utilizando `@capacitor/preferences`.
3. Ao reabrir o aplicativo (ou atualizar a página), o método `ngOnInit` em [`AppComponent`](file:///C:/Users/vanic/OneDrive/Documentos/app-kanban/src/app/app.component.ts) recupera a lista de tarefas salva, garantindo persistência sem necessidade de servidores externos.

---

## 🔮 Roadmap & Melhorias Futuras

- [ ] Suporte a arrastar e soltar tarefas (*Drag and Drop* entre colunas).
- [ ] Filtro por texto e ordenação por data de entrega ou prioridade.
- [ ] Atribuição de etiquetas coloridas (tags/categorias) para cada tarefa.
- [ ] Notificações locais via `@capacitor/local-notifications` para tarefas próximas do vencimento.
- [ ] Modo escuro (*Dark Mode*) com chaveamento manual ou automático.
- [ ] Sincronização em nuvem (ex: Firebase / Supabase) para backup multi-dispositivo.

---

## 📄 Licença

Este projeto foi desenvolvido para fins de gerenciamento e demonstração técnica. Consulte o repositório ou proprietário para detalhes de licenciamento comercial.
