# Plano de implementação — site da cartomante Rayssa Vitória

19 de dez. de 2026 · @Fernanda

## Resumo

O projeto entrega duas páginas com a mesma identidade: o site portfólio de uma página (`/`) e a página de links para a bio do Instagram (`/links`). O desenvolvimento é mobile first, com 360 px como tela de referência.

| Decisão | Escolha | Motivo |
| --- | --- | --- |
| Framework | Astro com adaptador Vercel | Envia pouco JavaScript ao celular e permite uma rota de servidor para a agenda |
| Estilo | Tailwind CSS v4 com tokens em CSS | Design system em um único arquivo de variáveis |
| Animação | GSAP (ScrollTrigger, SplitText, Flip) e Lenis | Controle fino de rolagem e de sequência; todos gratuitos |
| Agenda | Google Calendar API lida no servidor por uma conta de serviço | A Rayssa só mexe no Google Agenda; nenhuma chave vai para o navegador |
| Contato | Link `wa.me` com mensagem pré-preenchida | Sem backend de mensagens; o horário escolhido já vai no texto |
| Hospedagem | Vercel | Deploy por push e cache de borda para a rota da agenda |

O site não faz reserva automática. O visitante escolhe um horário livre e envia a mensagem; a Rayssa confirma no WhatsApp e cria o evento no Google Agenda, o que remove o horário do site em até 1 minuto.

O plano está dividido em 9 fases, cada uma com entregáveis e critérios de aceite, para ser executado por um agente de código (Codex ou Opus 5.5) uma fase por vez.

## Referências e direção estética

A direção é “editorial noturno”: fundo preto-azulado profundo, tipografia serifada grande, muito respiro e um único gesto de movimento forte por seção. O misticismo vem de cartas reais de um baralho cigano antigo, nunca de desenhos; a credibilidade vem de foto real, texto claro, preços e duração visíveis.

Revisão de 19/12/2026: a primeira versão usava fundo marrom, cartas e retratos desenhados em SVG, leque que “respirava”, poeira dourada e constelação. Fernanda avaliou o conjunto como infantil e amador. Ilustrações vetoriais de cartas, pessoas ou símbolos e animações decorativas em repetição ficam fora do projeto.

| Referência | O que a página mostra | O que aproveitar |
| --- | --- | --- |
| [vonder.ai](https://www.vonder.ai) | Vídeo em loop no hero e uma sequência de quadros ligada à rolagem | Objeto central que se transforma conforme a rolagem: aqui, o baralho |
| [koesia.it](https://koesia.it) | Hero em tela cheia com frase editorial curta e slides de largura total | Hero com uma frase só e carrossel de tela cheia para as tiragens |
| [quynh.moe](https://quynh.moe) | Fundo quase preto (`#070707`), navegação mínima de três links, preloader próprio | Abertura com preloader curto e navegação enxuta |

Limite desta análise: a leitura automática dessas páginas traz o HTML, não o movimento. Na Fase 0 o agente (ou a Fernanda) grava a tela de cada referência no celular e anota os três efeitos preferidos, para calibrar tempos e curvas.

O perfil [@rayssavitoriaterapias](https://www.instagram.com/rayssavitoriaterapias) não pôde ser lido: o Instagram bloqueia acesso automatizado. A paleta e a tipografia abaixo são provisórias e devem ser ajustadas na Fase 0 a partir de capturas do perfil. As fotos devem vir dos arquivos originais da Rayssa, não baixadas do Instagram, que comprime as imagens.

O que evitar: cartas e retratos desenhados, animações decorativas em repetição, roxo neon, estrelas genéricas de banco de imagem, fontes “de bruxa”, brilho em excesso e promessas de resultado. Esses elementos reduzem a confiança.

## Design system

Todos os valores vivem em `src/styles/tokens.css` como variáveis CSS e são expostos ao Tailwind v4 por `@theme`. Nenhum componente usa cor, tamanho ou duração fora dos tokens.

### Cores

| Token | Valor | Uso |
| --- | --- | --- |
| `--color-noite` | `#0A0C12` | Fundo principal, preto-azulado |
| `--color-noite-2` | `#141823` | Superfícies e cartões |
| `--color-noite-3` | `#1F2636` | Luz fria no alto da página |
| `--color-pergaminho` | `#F8F1E1` | Texto principal e seções claras |
| `--color-nevoa` | `#C5C2C9` | Texto secundário |
| `--color-ouro` | `#EBA31B` | Acento único: linhas, ícones, foco |
| `--color-petroleo` | `#215D67` | Links sobre pergaminho e verso das cartas |
| `--color-vinho` | `#7C3150` | Reserva da paleta, sem uso: seleção e destaque usam ouro preenchido com texto noite |
| `--color-whats` | `#1FA855` | Somente no botão do WhatsApp |

Regras: o ouro nunca preenche áreas grandes; todo par texto/fundo atinge contraste 4,5:1; uma seção clara (pergaminho) quebra o ritmo escuro na parte “Sobre”.

### Tipografia

| Papel | Fonte | Tamanho no celular | Tamanho no desktop |
| --- | --- | --- | --- |
| Display | Instrument Serif, com itálico para ênfase | 44 px | 96 px |
| Título de seção | Instrument Serif | 32 px | 56 px |
| Corpo | Manrope 400 | 16 px, entrelinha 1,6 | 18 px |
| Rótulos | Manrope 600, maiúsculas, espaçamento 0,12em | 12 px | 13 px |

Os tamanhos usam `clamp()` entre 360 px e 1440 px. As fontes são auto-hospedadas em WOFF2, com `font-display: swap` e pré-carregamento apenas da display.

### Espaçamento, forma e textura

- Escala de espaçamento em múltiplos de 4 px: 4, 8, 12, 16, 24, 32, 48, 72, 112.
- Margem lateral de 20 px no celular e 48 px no desktop; largura máxima de texto de 62 caracteres.
- Raios: botões e links em pílula (raio total); 12 px em chips e campos; 14 px em cartões e fotos. As cartas mantêm a proporção 2:3 do baralho escaneado, com cantos quase retos.
- Linhas de 1 px em ouro com 40% de opacidade como divisores.
- Grão de filme sobre o fundo, em PNG de 200 px repetido com 6% de opacidade.
- Imagens: cartas reais escaneadas e fotografias. Não há ilustrações; os únicos SVG são ícones de interface (setas, menu, Instagram).

### Tokens de movimento

| Token | Valor | Uso |
| --- | --- | --- |
| `--ease-suave` | `cubic-bezier(0.22, 1, 0.36, 1)` | Entradas de texto e de cartas |
| `--ease-virar` | `cubic-bezier(0.65, 0, 0.35, 1)` | Giro de carta |
| `--dur-rapida` | 200 ms | Toque e foco |
| `--dur-media` | 600 ms | Revelação de texto |
| `--dur-lenta` | 1200 ms | Giro de carta e transições de seção |
| `--stagger` | 60 ms | Atraso entre itens de uma sequência |

### Componentes

| Componente | Variações | Observação |
| --- | --- | --- |
| Botão | Primário (ouro vazado), WhatsApp, texto | Altura mínima de 48 px |
| Carta | Frente, verso, miniatura | Imagem real da carta na frente e verso em trama de losangos; elemento 3D com duas faces |
| Cartão de tiragem | Fechado, aberto | Nome, duração, preço, para quem serve, botão de agendar |
| Chip de horário | Livre, selecionado, indisponível | Alvo de toque de 44 px no mínimo |
| Seletor de dia | Faixa horizontal com rolagem por toque | Mostra 14 dias |
| Depoimento | Texto e primeiro nome | Só depoimentos reais e autorizados |
| Cabeçalho | Marca e botão de menu | Menu em tela cheia no celular |
| Barra fixa inferior | Botão “Agendar” | Aparece depois do hero, só no celular |
| Item de link | Padrão, destaque | Usado na página `/links` |

As cartas vêm de um baralho Lenormand alemão de c. 1875–1899, em domínio público: “Die ächten Wahrsagekarten der Kartenschlägerin Mlle Lenormand”, digitalizado pela Bibliothèque nationale de France (Gallica, btv1b105433047) e disponível no Wikimedia Commons. O site usa cinco das 36 cartas (Sol, Lua, Estrela, Chave e Trevo), em `src/assets/cartas/`. Baralhos comerciais atuais têm direitos autorais e não entram. Se a Rayssa preferir o baralho dela, é preciso autorização da editora.

As fotos da seção Sobre e da página `/links` são provisórias, do Unsplash (Caroline Badran e Rob Wicks), até chegarem os retratos originais.

## Stack e arquitetura

O site é estático, com uma única rota de servidor para a agenda. Todo o conteúdo editável fica em arquivos de dados, separado dos componentes.

| Camada | Tecnologia | Observação |
| --- | --- | --- |
| Framework | Astro, versão estável atual, com TypeScript estrito | Páginas pré-renderizadas; ilhas de JavaScript só onde há interação |
| Estilo | Tailwind CSS v4 | Tokens em `tokens.css` |
| Animação | GSAP com ScrollTrigger, SplitText e Flip; Lenis para rolagem suave | Carregados sob demanda, depois do primeiro desenho da página |
| Agenda | `googleapis` na rota `/api/disponibilidade` | Executa no servidor da Vercel |
| Datas | `date-fns` e `date-fns-tz` | Fuso fixo `America/Sao_Paulo` |
| Validação | Zod | Variáveis de ambiente e resposta da API |
| Testes | Vitest para o cálculo de horários; Playwright para o fluxo no celular |  |
| Hospedagem | Vercel | Pré-visualização a cada push |

### Estrutura de pastas

```text
src/
  pages/
    index.astro            site principal
    links.astro            página de links da bio
    api/disponibilidade.ts rota de servidor da agenda
  components/              Hero, Sobre, Tiragens, Agenda, Contato, Rodape...
  components/ui/           Botao, Carta, ChipHorario, SeletorDia...
  content/
    site.ts                nome, WhatsApp, redes, textos gerais
    tiragens.ts            lista de tiragens (nome, duração, preço, descrição)
    links.ts               itens da página de links
    depoimentos.ts
  lib/
    agenda/                cliente Google, cálculo de horários, tipos
    whatsapp.ts            montagem do link e da mensagem
    motion/                registro do GSAP, Lenis, animações por seção
  styles/tokens.css
public/                    fontes, imagens, cartas, og-image
```

### Regras para o agente

- Mobile first: o CSS base é o de 360 px; `min-width` adiciona o resto em 768 px e 1200 px.
- Nenhuma credencial em código ou no navegador; tudo em variáveis de ambiente da Vercel.
- Textos, preços e links só em `src/content/`; componentes não contêm conteúdo fixo.
- Cada animação fica em um módulo próprio em `lib/motion/` e respeita `prefers-reduced-motion`.
- Um commit por tarefa, com mensagem no padrão Conventional Commits.

## Estrutura do site

A página principal tem sete seções em rolagem única, na ordem em que um visitante vindo do Instagram decide: quem é, o que oferece, quando pode, como falar.

| Ordem | Seção | Conteúdo | Ação principal |
| --- | --- | --- | --- |
| 1 | Hero | Nome, uma frase de posicionamento, a carta O Sol e, logo abaixo, o leque de cartas reais | “Ver horários” |
| 2 | Sobre | História da Rayssa em 3 parágrafos curtos, foto real, há quanto tempo atende | Seguir a rolagem |
| 3 | Como funciona | 3 passos: escolher a tiragem, escolher o horário, confirmar no WhatsApp; formato do atendimento | — |
| 4 | Tiragens | Um cartão por tiragem: nome, para que serve, duração, preço, quantidade de cartas | “Agendar esta tiragem” |
| 5 | Depoimentos | 3 a 5 relatos reais e autorizados | — |
| 6 | Agenda | Seletor de dia e horários livres, com a tiragem já selecionada | “Enviar no WhatsApp” |
| 7 | Contato e rodapé | WhatsApp, Instagram, dúvidas frequentes, aviso de responsabilidade, privacidade | WhatsApp |

### Comportamento no celular

- A barra fixa inferior com “Agendar” aparece ao sair do hero e leva à seção Agenda.
- O menu abre em tela cheia com quatro itens: Sobre, Tiragens, Agenda, Contato.
- Tiragens são um carrossel horizontal com encaixe por toque; no desktop viram grade.
- Escolher uma tiragem rola até a Agenda e mantém a escolha.
- Todos os alvos de toque têm 44 px ou mais; nada depende de passar o mouse.

### Conteúdo que sustenta a credibilidade

- Preço e duração visíveis em cada tiragem, sem “consulte”.
- Explicação honesta do que é uma leitura de baralho cigano e do que ela não é.
- Aviso no rodapé: a leitura é orientação e não substitui acompanhamento médico, psicológico, jurídico ou financeiro.
- Política de privacidade curta: o site não coleta dados; a conversa acontece no WhatsApp.
- Depoimentos só com autorização por escrito; nenhum texto inventado.

## Animações

Uma carta real, O Sol, é o fio condutor: ela abre a página e acompanha a rolagem até pousar no leque. O resto é revelação discreta de texto e de blocos. Nenhuma animação fica em repetição.

| Nº | Onde | Animação | Técnica |
| --- | --- | --- | --- |
| A1 | Abertura | A carta O Sol surge de verso no centro da tela, vira e assenta no hero; só então o texto aparece | Linha do tempo GSAP; pulada em visitas repetidas na mesma sessão; o conteúdo volta sozinho se o script falhar |
| A2 | Hero até o leque | Ao rolar, a carta desce, dá uma volta completa mostrando o verso e pousa sobre um monte, que se abre em leque de cinco cartas reais | ScrollTrigger com `scrub`, sem rolagem presa; `transform` 3D |
| A3 | Leque | Toque em uma carta: ela sobe e mostra o nome e uma pergunta de reflexão | Classe CSS e `aria-pressed` |
| A12 | Hero, no desktop | A carta inclina de leve acompanhando o ponteiro | `quickTo` do GSAP |
| A13 | Tiragens, Depoimentos | Os blocos sobem e aparecem em sequência ao entrar na tela | `stagger` de 80 ms, uma vez |
| A14 | Como funciona | Linha do tempo: a linha dourada desce com a rolagem e cada passo aparece quando ela chega | ScrollTrigger com `scrub` suavizado |
| A15 | Sobre, Como funciona, Depoimentos | O texto começa apagado e as letras acendem uma a uma conforme a rolagem | SplitText por letras com `scrub` |
| A16 | Menu, barra fixa, dúvidas frequentes | O menu entra com opacidade e itens em sequência; a barra sobe e desce; as respostas abrem com altura animada | Transições CSS com `@starting-style`; Web Animations na sanfona |
| A4 | Todas | Títulos revelados linha a linha por máscara | SplitText com `overflow: hidden` |
| A5 | Sobre | A foto é revelada por um recorte em forma de carta que se expande até o formato final | `clip-path` animado ligado à rolagem |
| A7 | Tiragens | Ao abrir um cartão, miniaturas de cartas voam do monte e montam o desenho da tiragem (3 em linha, 5 em cruz, 9 em quadrado, mesa de 36) | GSAP Flip com `stagger` |
| A8 | Agenda | Os horários do dia surgem em sequência; o chip escolhido muda de cor aos poucos | `stagger` e transição CSS |
| A10 | Entre páginas | A marca permanece no lugar na ida de `/` para `/links` e na volta | View Transitions do Astro |
| A11 | Botão do WhatsApp | Brilho que percorre a borda uma vez quando um horário é escolhido | `conic-gradient` animado |

A2 é a assinatura do site. A7 explica cada tiragem mostrando a disposição real das cartas, coisa que um texto não faz. A6 (constelação) e A9 (poeira dourada) foram removidas na revisão de 19/12/2026.

### Regras de movimento

- Só `transform` e `opacity` são animados; a única exceção é a altura das respostas em “Dúvidas frequentes”, que abre por ação da visitante.
- Nada muda de estado de uma vez: toque, foco, seleção e âncoras têm transição; as animações ligadas à rolagem usam `scrub` suavizado.
- No celular não há trecho com rolagem presa por mais de uma altura de tela.
- Lenis fica ativo só em telas com ponteiro fino; no toque vale a rolagem nativa.
- Com `prefers-reduced-motion`, A1, A2, A5, A7 e A12 a A16 viram estados estáticos e o restante vira transição de opacidade de 200 ms.
- Inclinação das cartas pelo giroscópio é opcional e fica para depois do lançamento, porque o iOS exige pedido de permissão.

## Agenda dinâmica com Google Agenda

A Rayssa controla tudo pelo Google Agenda: ela marca quando atende e quando está ocupada, e o site calcula e mostra os horários livres dos próximos 14 dias, com atraso máximo de cerca de 1 minuto.

*Diagram: Um evento criado no Google Agenda tira o horário do site (ciclo da agenda · 6 etapas)*

O ciclo fecha na Rayssa: o horário só deixa de aparecer quando ela cria o evento, por isso a confirmação pelo WhatsApp faz parte do fluxo.

### Como a Rayssa usa

1. Ela cria uma agenda secundária chamada “Atendimentos – site” e nela marca as janelas em que atende, por exemplo um evento semanal de terça a sábado, das 14h às 20h.
2. Para abrir um horário extra, ela cria mais um evento nessa agenda. Para fechar um dia, apaga ou encurta a janela daquele dia.
3. Quando confirma uma cliente, ela cria o evento da consulta na agenda pessoal. Qualquer compromisso marcado como “Ocupado” na agenda pessoal remove aquele intervalo do site.

Variante mais simples, se ela preferir uma agenda só: as janelas ficam fixas em `src/content/site.ts` e o site lê apenas os compromissos. A desvantagem é que mudar o expediente passa a exigir alteração no código.

### Como o site lê

| Passo | O que acontece |
| --- | --- |
| 1 | O navegador chama `GET /api/disponibilidade?dias=14` |
| 2 | A rota autentica com a conta de serviço, escopo `calendar.readonly` |
| 3 | `events.list` na agenda de janelas, com `singleEvents=true`, devolve as janelas |
| 4 | [`freeBusy.query`](https://developers.google.com/workspace/calendar/v3/reference/freebusy/query?hl=pt-br) nas agendas de compromissos devolve só início e fim dos intervalos ocupados |
| 5 | A função pura `calcularLivres(janelas, ocupados)` subtrai os ocupados e devolve os intervalos livres por dia |
| 6 | A resposta sai com `Cache-Control: s-maxage=60, stale-while-revalidate=300` |
| 7 | No navegador, `gerarHorarios(livres, duracao)` fatia os intervalos conforme a tiragem escolhida |

### Regras de cálculo

| Regra | Valor inicial | Onde muda |
| --- | --- | --- |
| Passo entre horários | 30 min | `site.ts` |
| Duração | A da tiragem escolhida | `tiragens.ts` |
| Intervalo entre consultas | 15 min | `site.ts` |
| Antecedência mínima | 2 horas | `site.ts` |
| Horizonte | 14 dias | `site.ts` |
| Fuso | `America/Sao_Paulo` | fixo |

### Configuração no Google (feita uma vez)

1. Criar um projeto no Google Cloud e ativar a Google Calendar API.
2. Criar uma conta de serviço e gerar a chave JSON.
3. No Google Agenda da Rayssa, compartilhar a agenda “Atendimentos – site” com o e-mail da conta de serviço, permissão “Ver todos os detalhes do evento”.
4. Compartilhar a agenda pessoal com o mesmo e-mail, permissão “Ver apenas livre/ocupado”.
5. Gravar na Vercel: `GOOGLE_SA_EMAIL`, `GOOGLE_SA_PRIVATE_KEY`, `GCAL_JANELAS_ID` e `GCAL_OCUPADO_IDS`.

### Privacidade e falhas

- A rota devolve apenas intervalos de tempo; títulos e participantes dos eventos nunca saem do servidor.
- A chave da conta de serviço só permite leitura.
- Se o Google não responder, a seção mostra “Não foi possível carregar os horários” e o botão “Perguntar horários no WhatsApp”.
- O navegador busca os horários de novo ao voltar para a aba e antes de abrir o WhatsApp; se o horário escolhido sumiu, avisa e pede outro.

## Contato pelo WhatsApp

O contato é um link `https://wa.me/55DDDNUMERO?text=...` com a mensagem pronta, montado por `lib/whatsapp.ts`. O visitante só precisa tocar em enviar.

Modelo da mensagem com horário escolhido:

```text
Olá, Rayssa! Vi seu site e gostaria de agendar:
Tiragem: {nome da tiragem} ({duração} min)
Dia: {quinta-feira, 14/01}
Horário: {15h30}
Meu nome é 
```

| Ponto de entrada | Mensagem |
| --- | --- |
| Seção Agenda, com tiragem e horário | Modelo completo acima |
| Cartão de tiragem, sem horário | “Gostaria de saber mais sobre a tiragem {nome}” |
| Botão geral de contato e rodapé | “Olá, Rayssa! Vim pelo seu site.” |
| Página `/links` | “Olá, Rayssa! Vim pelo seu Instagram.” |

Regras de implementação:

- O texto passa por `encodeURIComponent`; o número fica em `site.ts`, só dígitos, com o código 55.
- O botão “Enviar no WhatsApp” só fica ativo com tiragem e horário selecionados.
- Abaixo do botão, uma linha avisa: “O horário é confirmado pela Rayssa na conversa.”
- O link abre em nova aba com `rel="noopener"`; no celular isso abre o aplicativo.

## Página de links para a bio

A página `/links` substitui o Linktree: uma tela única, feita para 360 px, com os mesmos tokens, fontes e cartas do site. Ela carrega sem GSAP, só com CSS, para abrir rápido dentro do navegador do Instagram.

| Ordem | Item | Destino | Tipo |
| --- | --- | --- | --- |
| 1 | Agendar uma leitura | `/#agenda` | Destaque |
| 2 | Falar no WhatsApp | Link `wa.me` com a mensagem do Instagram | Padrão |
| 3 | Conhecer as tiragens | `/#tiragens` | Padrão |
| 4 | Minha história | `/#sobre` | Padrão |
| 5 | Instagram | Perfil | Ícone no rodapé |

A lista fica em `src/content/links.ts`; incluir ou reordenar um link é editar uma linha. Outros destinos (curso, grupo, loja) entram ali quando existirem.

### Layout

- Topo: foto redonda da Rayssa, nome em Instrument Serif e uma linha de apresentação.
- Meio: os itens como “cartas deitadas”, com 56 px de altura, borda de 1 px em ouro e seta à direita.
- Abaixo dos links: o próximo horário livre (“Próximo horário: quinta, 15h30”), lido da mesma rota da agenda. Se a rota falhar, a linha some.
- Rodapé: ícones das redes e link para o site completo.

### Animações da página

| Nº | Animação | Técnica |
| --- | --- | --- |
| L1 | Os itens entram como cartas distribuídas de um monte, com 60 ms entre cada um | `@keyframes` com `animation-delay` |
| L2 | Ao tocar, o item afunda 2 px e um brilho dourado percorre a borda | `:active` e `conic-gradient` |
| L3 | Uma carta de verso flutua atrás da foto e gira devagar | Animação CSS em `transform` |
| L4 | O item de destaque pulsa uma vez depois de 3 segundos | `@keyframes` de execução única |
| L5 | A marca permanece no lugar ao seguir para o site | View Transitions do Astro |

Meta de peso: menos de 150 KB transferidos na primeira carga, com a foto incluída.

## Fases de implementação

São 9 fases, executadas em ordem, uma por sessão do agente. Cada fase termina com `npm run build` sem erros, os critérios de aceite conferidos em 360 px e um commit. As animações entram depois que o site já funciona sem elas.

| Fase | Entrega | Depende de |
| --- | --- | --- |
| 0 | Conteúdo, fotos e paleta definidos | Rayssa |
| 1 | Projeto criado e publicado em pré-visualização | — |
| 2 | Design system e página `/estilo` | 0, 1 |
| 3 | Site completo, estático, sem animação | 2 |
| 4 | Agenda lendo o Google Agenda | 1, acesso à agenda |
| 5 | Fluxo de agendamento até o WhatsApp | 3, 4 |
| 6 | Animações A1 a A11 | 3, 5 |
| 7 | Página `/links` | 2, 4 |
| 8 | Qualidade, SEO, domínio e entrega | todas |

### Fase 0 — Descoberta e conteúdo

1. Capturar 10 a 15 telas do Instagram da Rayssa e extrair cores, tipo de foto e tom de voz.
2. Gravar a tela das três referências no celular e anotar os efeitos preferidos.
3. Ajustar a paleta e as fontes provisórias do design system.
4. Preencher `site.ts`, `tiragens.ts`, `depoimentos.ts` e `links.ts` com o conteúdo real.
5. Reunir fotos originais e definir a origem da arte das cartas.

Aceite: nenhum texto de exemplo nos arquivos de conteúdo; paleta aprovada pela Rayssa.

### Fase 1 — Fundação

1. Criar o projeto Astro com TypeScript estrito, Tailwind v4, adaptador Vercel, ESLint e Prettier.
2. Criar a estrutura de pastas da seção “Stack e arquitetura”.
3. Configurar fontes auto-hospedadas e o layout base com metadados.
4. Conectar o repositório à Vercel.

Aceite: a URL de pré-visualização abre uma página com as duas fontes carregadas.

### Fase 2 — Design system

1. Escrever `tokens.css` com cores, tipografia, espaçamento, raios e movimento.
2. Construir os componentes de `components/ui/` listados na tabela de componentes.
3. Criar a página `/estilo`, fora do índice de busca, que exibe todos os tokens e componentes em todos os estados.

Aceite: `/estilo` legível em 360 px; contraste 4,5:1 em todos os pares; foco visível por teclado em todo componente interativo.

### Fase 3 — Site estático

1. Montar as sete seções na ordem definida, lendo de `src/content/`.
2. Implementar cabeçalho, menu em tela cheia e barra fixa inferior.
3. Implementar o carrossel de tiragens com `scroll-snap`.
4. Otimizar imagens com o componente `Image` do Astro, em AVIF e WebP.
5. Adicionar os breakpoints de 768 px e 1200 px.

Aceite: site navegável de ponta a ponta sem JavaScript de animação; sem rolagem horizontal em 360 px; Lighthouse móvel de desempenho 95 ou mais.

### Fase 4 — Agenda

1. Escrever `calcularLivres` e `gerarHorarios` como funções puras, com testes Vitest: janela sem compromissos, compromisso no meio, compromisso que cobre a janela, virada de dia, antecedência mínima, evento de dia inteiro.
2. Escrever o cliente Google com a conta de serviço e validar as variáveis com Zod.
3. Criar `/api/disponibilidade` com cache de 60 segundos e resposta validada.
4. Criar um modo simulado (`AGENDA_MOCK=1`) para desenvolver sem credenciais.

Aceite: testes passando; criar um evento na agenda de teste remove o horário da resposta em até 1 minuto; a resposta não contém títulos de eventos.

### Fase 5 — Fluxo de agendamento

1. Construir a seção Agenda: seletor de dia, chips de horário, estados de carregando, vazio e erro.
2. Ligar a escolha de tiragem à Agenda.
3. Implementar `lib/whatsapp.ts` e os quatro pontos de entrada.
4. Revalidar o horário escolhido antes de abrir o WhatsApp.
5. Escrever o teste Playwright em viewport de celular: escolher tiragem, dia e horário e conferir o link gerado.

Aceite: a mensagem chega ao WhatsApp com tiragem, dia e horário corretos em um aparelho real Android e um iOS.

### Fase 6 — Animações

1. Registrar GSAP e plugins em `lib/motion/`, com carregamento sob demanda.
2. Implementar na ordem: A4, A2, A3, A7, A8, A5, A1, A11, A10, A12, A13.
3. Implementar os estados de `prefers-reduced-motion` para cada uma.
4. Medir em um Android intermediário e cortar o que cair abaixo de 50 quadros por segundo.

Aceite: nenhuma animação causa mudança de layout (CLS abaixo de 0,05); com movimento reduzido o site continua completo; o conteúdo aparece mesmo se o JavaScript de animação falhar.

### Fase 7 — Página de links

1. Construir `/links` com `links.ts` e as animações L1 a L5.
2. Mostrar o próximo horário livre a partir da rota da agenda.
3. Testar dentro do navegador interno do Instagram em Android e iOS.

Aceite: primeira carga abaixo de 150 KB; todos os links funcionam dentro do Instagram.

### Fase 8 — Qualidade e entrega

1. Aplicar a lista de desempenho, acessibilidade e SEO da próxima seção.
2. Configurar domínio, variáveis de produção e análise de acessos.
3. Escrever o `README.md` e o guia de uma página para a Rayssa.
4. Fazer a revisão final com a Rayssa no celular dela.

Aceite: Lighthouse móvel com 90 ou mais em desempenho e 100 em acessibilidade; a Rayssa abre e fecha um horário sozinha seguindo o guia.

## Performance, acessibilidade e SEO

As metas valem para um Android intermediário em rede 4G, que é o cenário da maior parte do público.

| Medida | Meta |
| --- | --- |
| LCP (maior elemento visível) | até 2,5 s |
| CLS (mudança de layout) | abaixo de 0,05 |
| INP (resposta ao toque) | até 200 ms |
| JavaScript na primeira carga de `/` | até 120 KB comprimidos |
| Peso do hero | até 250 KB em imagens |

### Desempenho

- O hero aparece em HTML e CSS; GSAP carrega depois do primeiro desenho.
- Imagens com `width` e `height` declarados, `loading="lazy"` abaixo da dobra e `fetchpriority="high"` só na imagem do hero.
- Nenhum vídeo em reprodução automática no celular.
- A agenda é buscada quando a seção se aproxima da tela, não na carga inicial.

### Acessibilidade

- HTML semântico, um `h1`, ordem de títulos correta e `lang="pt-BR"`.
- Chips de horário como grupo de opções, com estado selecionado anunciado por leitor de tela.
- Cartas decorativas com `aria-hidden`; a “carta do momento” tem texto alternativo com o nome da carta.
- Menu em tela cheia com foco preso e fechamento por Esc.
- Texto ampliável a 200% sem quebra de layout.

### SEO e compartilhamento

- Título e descrição por página; imagem Open Graph de 1200 por 630 px com a identidade do site.
- Dados estruturados `ProfessionalService` com nome, área atendida, redes e faixa de preço.
- `sitemap.xml` e `robots.txt`; `/estilo` fora do índice.
- Endereços de âncora estáveis: `#sobre`, `#tiragens`, `#agenda`, `#contato`.

## Deploy e entrega

O site vai para a Vercel a partir do repositório Git: cada push gera uma pré-visualização e a branch `main` publica em produção.

1. Registrar o domínio, apontar para a Vercel e conferir o HTTPS.
2. Gravar as quatro variáveis da agenda nos ambientes de pré-visualização e de produção; a pré-visualização usa uma agenda de teste.
3. Ativar a análise de acessos da Vercel, que não usa cookies e dispensa aviso de consentimento.
4. Registrar o site no Google Search Console e enviar o sitemap.
5. Trocar o link da bio do Instagram para `https://dominio/links`.

### O que é entregue

| Item | Para quem |
| --- | --- |
| Repositório com `README.md`: como rodar, variáveis, como editar conteúdo | Fernanda |
| Guia de uma página: abrir horário, fechar dia, marcar consulta confirmada | Rayssa |
| Acesso de proprietária ao domínio e ao projeto do Google Cloud | Rayssa |
| Página `/estilo` como referência viva do design system | Fernanda |

## O que precisamos da Rayssa e pontos em aberto

Estes itens bloqueiam a Fase 0; sem eles o agente trabalha com conteúdo provisório marcado como `TODO`.

- [ ] Texto da história dela, ou áudio para transcrever
- [ ] Lista de tiragens com nome, duração, preço e para quem serve
- [ ] Formato do atendimento: chamada de vídeo, áudio, texto ou presencial
- [ ] 5 a 8 fotos originais em alta resolução
- [ ] Número do WhatsApp de atendimento
- [ ] Dias e horários em que atende
- [ ] Depoimentos com autorização por escrito
- [ ] Acesso à conta Google para compartilhar as agendas com a conta de serviço
- [ ] Nome de domínio desejado

Perguntas em aberto:

- A Rayssa aprova o Lenormand histórico em domínio público ou prefere fotografar o baralho dela?
- Ela prefere duas agendas (janelas e compromissos) ou a variante de agenda única?
- O pagamento é combinado no WhatsApp ou o site deve informar a forma de pagamento?
- Existem outros links para a página `/links`, como curso, grupo ou loja?

## Prompt inicial para o agente

Salve este documento no repositório como `docs/PLANO.md` e inicie cada sessão do Codex ou do Opus 5.5 com o texto abaixo, trocando o número da fase.

```text
Você vai implementar o site de uma cartomante de baralho cigano seguindo docs/PLANO.md.

Antes de escrever código:
1. Leia docs/PLANO.md inteiro.
2. Leia o estado atual do repositório.
3. Liste em até 10 linhas o que você fará nesta sessão.

Nesta sessão, execute somente a FASE {N} da seção "Fases de implementação".

Regras:
- Mobile first: escreva o CSS para 360 px e depois adicione 768 px e 1200 px.
- Use apenas os tokens de src/styles/tokens.css; não invente cores, tamanhos ou durações.
- Textos, preços e links ficam em src/content/; se faltar conteúdo, use um valor marcado com TODO e liste-o no final.
- Nenhuma credencial no código ou no navegador.
- Animações só com transform e opacity, sempre com alternativa para prefers-reduced-motion.
- Não adicione dependências fora da tabela "Stack e arquitetura" sem perguntar.
- Não avance para a próxima fase.

Ao terminar:
- Rode npm run build e os testes da fase.
- Confira cada critério de aceite da fase e diga, um por um, se foi atendido e como você verificou.
- Faça um commit por tarefa, no padrão Conventional Commits.
- Liste pendências, TODOs e decisões que precisam de mim.
```

Nas fases 2, 3, 6 e 7, peça também capturas de tela em 360 px de cada seção para revisar o resultado visual antes de aprovar a fase.
