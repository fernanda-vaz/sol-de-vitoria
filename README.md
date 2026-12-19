# Sol de Vitória

Site de Rayssa Vitória em Astro, TypeScript e Tailwind CSS. O site calcula horários e prepara uma mensagem no WhatsApp. A confirmação é manual.

[Site](https://dist-flame-eta-ns0458o710.vercel.app/) · [Bio](https://dist-flame-eta-ns0458o710.vercel.app/links) · [Guia visual](https://dist-flame-eta-ns0458o710.vercel.app/estilo) · [Guia da Rayssa em PDF](docs/Guia-Rayssa.pdf)

## Rodar localmente

O projeto foi testado com Node.js 26 e npm. Use a raiz do repositório.

```sh
npm ci
npm run dev
```

Abra [localhost:4321](http://localhost:4321). Para conferir no celular da mesma rede, use `npm run dev -- --host` e abra o endereço de rede exibido no terminal.

Para testar a agenda sem Google, pare o servidor e inicie com `AGENDA_MOCK=1 npm run dev`. Os horários são fictícios. Não envie a mensagem de teste para o número de atendimento. Sem credenciais e sem simulação, o site oferece contato direto pelo WhatsApp.

## Onde editar

| Arquivo | Conteúdo |
| --- | --- |
| `src/content/site.ts` | Nome, marca, WhatsApp com 55 e DDD, Instagram, domínio, fotos, aviso e privacidade |
| `src/content/home.ts` | Textos das seções da página inicial: história, passos, FAQ, agenda e rodapé |
| `src/content/agenda.ts` | Regras da agenda: fuso, dias, passo, pausa, antecedência e expediente de exemplo |
| `src/content/mensagens.ts` | Mensagens pré-preenchidas do WhatsApp |
| `src/content/ui.ts` | Rótulos de botões e campos compartilhados entre as páginas |
| `src/content/estilo.ts` | Exemplos exibidos somente na página `/estilo` |
| `src/content/tiragens.ts` | Nome, indicação, preço em centavos, duração em minutos e quantidade de cartas |
| `src/content/depoimentos.ts` | Relatos e primeiros nomes com autorização escrita |
| `src/content/links.ts` | Ordem dos links, rodapé e textos da bio |
| `src/content/cartas.ts` | Cartas reais usadas no site, mensagem de cada uma e ordem do leque |
| `src/content/movimento.ts` | Textos do leque e descrições das tiragens |
| `src/styles/tokens.css` | Paleta, tipografia, medidas e movimento |

Para trocar o retrato da seção Sobre, substitua `src/assets/sobre.jpg`. Para a foto circular da bio, substitua `src/assets/perfil.jpg` (quadrada, 448 px ou mais). As duas são fotos provisórias do Unsplash. As cartas ficam em `src/assets/cartas/` (2:3, 720 × 1080 px) e vêm de um Lenormand histórico em domínio público; para incluir outra, adicione o arquivo, o import em `src/lib/cartas.ts` e a entrada em `src/content/cartas.ts`. Revise os textos alternativos das duas imagens em `site.fotos`. A imagem compartilhada nas redes é `public/og-image.png` (1200 × 630).

## Google Agenda

Siga [a configuração e o teste das duas agendas](docs/AGENDA.md). Os valores de `GOOGLE_SA_EMAIL`, `GOOGLE_SA_PRIVATE_KEY`, `GCAL_JANELAS_ID` e `GCAL_OCUPADO_IDS` pertencem ao servidor. Use `.env.local` no desenvolvimento e as variáveis protegidas da Vercel nos ambientes remotos. Há um modelo em `.env.example`. Não envie credenciais ao GitHub. Use agendas de teste em Preview e as agendas da Rayssa em Production.

A rota `/api/disponibilidade?dias=14` lê as janelas e os horários ocupados com permissão de leitura. Dados pessoais dos eventos ficam fora da resposta. A escolha é verificada de novo ao retornar à aba e antes de abrir o WhatsApp.

## Verificar uma alteração

```sh
npm run check
npm run lint
npm run format:check
npm test
npx playwright install chromium webkit
npm run test:e2e
npm run build
```

O Playwright inicia um servidor próprio na porta 4336. O build precisa de acesso à rede para baixar as fontes na primeira execução. A Vercel recebe os arquivos estáticos e a função da agenda em `.vercel/output`.

## Publicação

A Vercel acompanha o [repositório](https://github.com/fernanda-vaz/sol-de-vitoria). A branch `main` publica em produção. Use uma branch separada para revisar uma prévia. Confira [o projeto na Vercel](https://vercel.com/fevaz-projects/sol-de-vitoria) após cada publicação.

Antes de divulgar o site:

- [ ] Substituir os exemplos de história, retratos, preços, atendimento e FAQ. Retirar depoimentos fictícios e publicar apenas os autorizados.
- [ ] Confirmar a área atendida e preencher `site.areaAtendida`. Confirmar o catálogo antes de expor a faixa de preço nos dados estruturados.
- [ ] Conectar as agendas, validar a retirada de uma vaga em até um minuto e revisar o [guia](docs/Guia-Rayssa.pdf) com a Rayssa.
- [ ] Conferir a bio no Instagram e o WhatsApp em Android e iOS físicos. Validar rolagem, movimento reduzido e o menu no celular da Rayssa.
- [ ] Registrar o domínio escolhido em nome da Rayssa, configurar DNS e HTTPS na Vercel e preencher `site.dominio` com a URL completa. Garantir a titularidade do domínio e do projeto Google Cloud pela Rayssa.
- [ ] Conferir o painel Web Analytics da Vercel. O script é incluído apenas no build de produção das páginas públicas.
- [ ] Após aprovação, definir `site.demonstracao` como `false` e publicar. Enquanto estiver ativa, a demonstração usa `noindex`. O guia `/estilo` e as prévias permanecem fora da indexação.
- [ ] Verificar o domínio no Google Search Console, enviar `/sitemap.xml` e atualizar a bio do Instagram com o endereço definitivo de `/links`.

[Plano de implementação](docs/PLANO.md) · [Direção visual](docs/DESCOBERTA.md) · [Capturas de revisão](docs/revisao/)
