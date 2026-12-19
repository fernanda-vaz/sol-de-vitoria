# Agenda de atendimentos

A rota `GET /api/disponibilidade?dias=14` aceita de 1 a 14 dias, incluindo hoje em São Paulo. O corpo contém uma lista de intervalos livres com `inicio` e `fim` em milissegundos Unix. O fim é exclusivo. A rota não cria eventos. A página consulta a API ao se aproximar da agenda. Ao voltar à aba ou enviar o pedido, a consulta com `revalidar=1` ignora o cache. Sem credenciais, o visitante pode perguntar os horários pelo WhatsApp.

## Teste local

Com o servidor parado, execute `AGENDA_MOCK=1 npm run dev` e acesse `/api/disponibilidade?dias=14`. O cabeçalho `X-Agenda` deve indicar `simulada`. O expediente de demonstração fica em `src/content/site.ts`. Rode `npm test` para verificar o cálculo e as respostas simuladas do Google.

## Configuração real

1. Ative Google Calendar API no projeto Google Cloud e crie uma conta de serviço de leitura.
2. Compartilhe a agenda secundária de janelas com o e-mail dessa conta, permitindo ver detalhes dos eventos. Compartilhe as agendas de compromissos apenas com acesso livre/ocupado.
3. Na Vercel, configure separadamente Preview e Production. Use agendas de teste em Preview. Defina `GOOGLE_SA_EMAIL` com o e-mail da conta, `GOOGLE_SA_PRIVATE_KEY` com o campo private_key, `GCAL_JANELAS_ID` com o ID da agenda secundária e `GCAL_OCUPADO_IDS` com os IDs das agendas de compromissos separados por vírgulas. Remova `AGENDA_MOCK`. Faça um novo deploy. Nunca inclua a chave em commits ou mensagens.
4. Em uma data futura dentro do período, crie uma janela das 14h às 18h. Consulte a rota, marque um compromisso ocupado das 15h às 16h na agenda de teste e consulte a mesma URL após 60 segundos. Sem outros eventos, os intervalos esperados são 14h–14h45 e 16h15–18h. Apague os eventos de teste ao terminar.

A Vercel deve revalidar após 60 segundos. Erros de entrada retornam 400. Falta de configuração, falha de leitura ou resposta incompleta de livre/ocupado retornam 503 sem detalhes nem cache. Uma lista vazia com status 200 significa ausência de janelas disponíveis.

## Verificação do fluxo

Instale os navegadores com `npx playwright install chromium webkit` e rode `npm run test:e2e`. O teste inicia um servidor isolado e intercepta os links de WhatsApp. No modo simulado manual, não envie a mensagem de teste ao número real.
