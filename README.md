# Gerador de Propostas Comerciais

Ferramenta web desenvolvida para criar propostas comerciais persuasivas, responsivas e premium em minutos, rodando **100% no navegador (Client-side)** sem dependências de backend.

O aplicativo fornece um visualizador A4 em tempo real e exportação nativa para PDF. Ele usa templates baseados em estratégias reais de conversão e permite total customização visual da proposta, respeitando a identidade da marca do usuário.

---

## 🛠️ Tecnologias Utilizadas
- **React 19**
- **Vite 7**
- **TypeScript**
- **Tailwind CSS v4** (Com variáveis CSS puras injetadas nativamente via `@theme inline`)
- **Zustand** (Com `persist` middleware armazenando o estado e edições no `localStorage`)
- **TanStack React Router** (Roteamento simples, code-based)
- **html-to-image + jsPDF** (Processamento e Exportação das páginas renderizadas para `.pdf`)
- **Lucide React** (Ícones)
- **Nanoid** (Geração de IDs)

---

## 📁 Estrutura de Pastas

```text
src/
├── components/
│   ├── proposal/
│   │   ├── EditorPanel.tsx      # Sidebar de edição com formulários divididos por seções
│   │   ├── Group.tsx            # Componente de acordeão/grupo colapsável para o EditorPanel
│   │   ├── ProposalPreview.tsx  # Visão das páginas A4 renderizando dinamicamente as seções
│   │   ├── SectionHeader.tsx    # Cabeçalho padrão (Kicker mono + Número em Accent + H2)
│   │   └── Wizard.tsx           # Modal fullscreen de 3 passos para iniciar a proposta guiada
├── lib/
│   ├── proposal.ts              # Definições de Tipagem, Utilitários de Preço, Formatação
│   ├── store.ts                 # Configuração do Zustand store com persistência (localStorage)
│   └── templates/               # Módulo de cópias persuasivas e defaults injetados
│       ├── agencia.ts
│       ├── consultoria.ts
│       ├── infoproduto.ts
│       ├── juridico.ts
│       ├── saude.ts
│       ├── tech.ts
│       └── index.ts             # Funções de export e factory (`fromTemplate`)
├── pages/
│   ├── EditorPage.tsx           # View do painel lateral alinhado ao preview (lida c/ export PDF)
│   ├── HomePage.tsx             # View principal (Hero Section, Templates Grid, Call to Actions)
│   └── NotFoundPage.tsx         # Rota coringa para URL / ID inválido (Fallback 404)
├── App.tsx                      # Setup do Router com TanStack
├── main.tsx                     # Entrypoint da Aplicação
└── styles.css                   # Definição dos 4 Temas, Pares de Fontes e Classes utilitárias base
```

---

## 🚀 Funcionalidades Principais

- **6 Templates Especializados:** Agência, Consultoria, Jurídico, Saúde, Tech, Infoproduto.
- **Edição em Tempo Real:** Conforme você edita no formulário lateral, a proposta A4 reflete instantaneamente, salvando o progresso automaticamente no navegador (`Auto-salvo`).
- **Personalização de Marca:** Altere a cor primária (Accent Color), suba sua logo e combine-os com um dos 4 Temas visuais dinâmicos (`dark-gold`, `dark-indigo`, `light-editorial`, `minimal-mono`) e 6 combinações tipográficas profissionais escolhidas a dedo.
- **Estrutura Persuasiva Adaptativa:** Mude a ordem de renderização ou oculte blocos inteiros (Ex: Ocultar depoimentos). A renderização acompanha a ordenação customizada pelo usuário no painel.
- **Exportação Otimizada em PDF:** Captura de blocos DOM iterados página a página preservando CSS de alta complexidade (Ex: gradientes radiais, sombras, cores de acento calculadas para melhor contraste visual) de forma totalmente offline.
- **Ticket e Valores:** Adiciona lógicas amigáveis como mostrar o "Custo por dor/ausência em 12 meses", simular "Economias se o serviço for fechado separadamente" e precificar "por dia" caso feche o serviço global.

---

## 💻 Como Rodar o Projeto (Dev)

Como não existem dependências de backend ou credenciais `.env`, tudo o que você precisa é o Node.js.

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Inicie o ambiente de desenvolvimento Vite:**
   ```bash
   npm run dev
   ```
   > A aplicação estará disponível na porta definida (normalmente `http://localhost:5173/`).

3. **Geração de Build (Produção):**
   ```bash
   npm run build
   ```
   A build é verificada rigorosamente pela validação estrita do Typescript.

---

## 🛡️ Notas de Arquitetura & UX
- O projeto processa o armazenamento da imagem enviada para Logo através de um `<canvas>` transparente, restringindo as dimensões máximas a 480px no `FileReader` e otimizando o base64 para evitar que o limite de armazenamento nativo do browser (`localStorage`) estoure.
- A ferramenta calcula dinamicamente se o texto impresso em cima da cor de base ("Accent") escolhida pelo usuário deve ser preto ou branco utilizando um algorítmo padrão de luminância visual.
