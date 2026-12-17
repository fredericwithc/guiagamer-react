# GuiaGamer React

Interface web do **GuiaGamer** feita em React, um app de detonados de jogos com sistema de pistas progressivas para evitar spoilers indesejados.

Este MVP foi desenvolvido para a pos-graduacao em Desenvolvimento Front-end Avancado da PUC-Rio, utilizando React, React Router e CSS puro.

## Sobre o projeto

O GuiaGamer nasceu pra resolver tres problemas comuns dos gamers ao consultar detonados online:

- Exposicao a spoilers de partes do jogo que o jogador ainda nao chegou
- Dificuldade de lembrar exatamente onde parou no detonado
- Necessidade de consultar diferentes sites dependendo do jogo

Para evitar spoilers, o app oferece um sistema de pistas em 3 niveis:

- **Dica leve**: uma sugestao sutil, sem entregar a resposta
- **Dica direta**: orientacao mais clara
- **Passo completo**: a resposta detalhada

Assim, o jogador escolhe quanto quer revelar a cada momento.

Alem disso, o app permite marcar etapas como concluidas, com persistencia do progresso via localStorage, ajudando o jogador a acompanhar seu avanco em cada jogo. A Home mostra uma barra de progresso dinamica para cada jogo baseada nas etapas concluidas.

## Tecnologias usadas

- **React 18** - biblioteca para construcao de interfaces
- **React Router DOM** - gerenciamento de rotas e navegacao
- **Vite** - build tool moderno e rapido
- **CSS puro** - estilizacao sem frameworks
- **Google Fonts** (Space Grotesk e Albert Sans)
- **localStorage** - persistencia de progresso no navegador

## Como rodar o projeto

### Pre-requisitos

- Node.js 18 ou superior

### Passo a passo

1. Clonar o repositorio: `git clone https://github.com/fredericwithc/guiagamer-react.git`

2. Entrar na pasta: `cd guiagamer-react`

3. Instalar as dependencias: `npm install`

4. Rodar o servidor de desenvolvimento: `npm run dev`

5. Abrir no navegador: `http://localhost:5173`

## Estrutura de pastas

```
guiagamer-react/
├── public/
│   └── imagens/              (capas dos jogos)
├── src/
│   ├── assets/
│   ├── components/           (componentes reutilizaveis)
│   │   ├── Button/
│   │   ├── EtapaCard/
│   │   ├── Footer/
│   │   ├── FormField/
│   │   ├── GameCard/
│   │   └── Header/
│   ├── pages/                (paginas da aplicacao)
│   │   ├── Cadastrar/
│   │   ├── CadastrarEtapa/
│   │   ├── Detonado/
│   │   ├── Home/
│   │   └── NotFound/
│   ├── data/                 (dados simulados em JSON)
│   │   └── jogos.json
│   ├── utils/                (funcoes utilitarias)
│   │   └── progresso.js
│   ├── App.jsx               (rotas principais)
│   ├── main.jsx              (ponto de entrada)
│   └── index.css             (estilos globais)
└── index.html
```

## Componentes reutilizaveis

O projeto segue o principio de componentizacao do React, com 6 componentes reutilizaveis:

### 1. Header
Cabecalho com logo, tagline e menu de navegacao. Aparece em todas as paginas.

### 2. Footer
Rodape com logo, tagline e copyright. Aparece em todas as paginas.

### 3. GameCard
Card de jogo utilizado na Home. Mostra capa, nome, plataforma e barra de progresso dinamica baseada no localStorage.

### 4. EtapaCard
Card de etapa utilizado no Detonado. Contem o sistema de pistas progressivas e botao de concluir etapa.

### 5. Button
Botao reutilizavel com variantes (primary, secondary, danger), suporte a tooltip e diferentes tipos.

### 6. FormField
Campo de formulario reutilizavel que renderiza input ou textarea, com label e indicador de obrigatoriedade. Usado em todos os formularios do app.

## Paginas

### Home (`/`)
Lista todos os jogos cadastrados em formato de cards com barra de progresso. Permite criar novo jogo.

### Detonado (`/detonado/:id`)
Mostra as etapas de um jogo especifico. Usa o parametro `:id` da URL para carregar os dados corretos. Permite marcar etapas como concluidas e cadastrar novas etapas.

### Cadastrar (`/cadastrar`)
Formulario para cadastrar um novo jogo. Mostra a rota atual usando `useLocation`.

### CadastrarEtapa (`/detonado/:id/cadastrar-etapa`)
Formulario para cadastrar uma nova etapa em um jogo especifico. Usa `useParams` para identificar o jogo correto.

### NotFound (`*`)
Pagina 404 personalizada para rotas inexistentes. Mostra qual URL o usuario tentou acessar.

## Hooks do React Router utilizados

- **useNavigate**: navegacao programatica apos acoes do usuario (voltar, apos cadastro)
- **useParams**: captura o `:id` do jogo na URL `/detonado/:id` e `/detonado/:id/cadastrar-etapa`
- **useLocation**: exibe a rota atual na pagina de cadastro e na 404

## Hooks do React utilizados

- **useState**: controle de estados locais (formularios, pistas abertas, carregamento, progresso)
- **useEffect**: simular requisicoes com delay e carregar dados ao montar o componente

## Simulacao de requisicoes

Conforme o escopo do MVP, as requisicoes a um servidor sao simuladas atraves da leitura de um arquivo JSON local em `src/data/jogos.json`.

O arquivo contem a lista de jogos com suas etapas e pistas, simulando o retorno de uma API. Um delay de 500ms com `setTimeout` simula o tempo de uma requisicao real, permitindo mostrar o indicador de carregamento.

## Persistencia com localStorage

O progresso do usuario (etapas marcadas como concluidas) eh salvo no localStorage do navegador, garantindo que o estado persista entre sessoes.

Funcoes utilitarias para gerenciar o progresso estao em `src/utils/progresso.js`:

- **getEtapasConcluidas(jogoId)**: retorna array com IDs das etapas concluidas do jogo
- **toggleEtapaConcluida(jogoId, etapaId)**: marca ou desmarca uma etapa como concluida
- **isEtapaConcluida(jogoId, etapaId)**: verifica se uma etapa especifica esta concluida

A barra de progresso dos cards na Home eh calculada em tempo real baseada nesses dados.

## Usabilidade e responsividade

- **Loaders**: feedback visual durante o "carregamento" das requisicoes simuladas
- **Mensagens condicionais**: avisos como "Nao iniciado", "X de Y etapas", "jogo nao encontrado", "nenhuma etapa cadastrada"
- **Tooltips**: textos explicativos ao passar o mouse nos botoes
- **Layout responsivo**: adaptacao para desktop, tablet e mobile via media queries
- **Feedback de acoes**: estados visuais para botoes (hover, ativo, concluido)
- **Barra de progresso visual**: indicacao grafica de quanto o usuario avancou em cada jogo

## Paleta de cores

Paleta personalizada com fundo escuro e destaque em dourado:

- Fundo: `#161A26`
- Superficie: `#212636`
- Primaria (dourado): `#F0A857`
- Secundaria (azul): `#7C9CFF`
- Concluido (verde): `#5FBF8A`

## Scripts disponiveis

- `npm run dev` - inicia o servidor de desenvolvimento
- `npm run build` - gera o build de producao
- `npm run preview` - visualiza o build de producao localmente
- `npm run lint` - executa o linter

## Autor

**Frederic Chome Bombini Leyenberger**

Projeto de MVP da pos-graduacao em Engenharia de Software (Desenvolvimento Front-end Avancado) na PUC-Rio.