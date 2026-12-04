# Changelog

## 0.17.2 · 04/12/2026

- Tela do conector: respostas de gateway não exibem mais erros de JSON. Se o login estiver temporariamente indisponível, a página orienta a tentar novamente.

## 0.17.1 · 04/12/2026

- MCP remoto: login do Meta Muse pelo callback HTTPS exato, sem mudar a autenticação nem as permissões do membro.

## 0.17.0 · 02/12/2026

Criar membro pelo agente:
- `criar_membro`: faz o mesmo que o botão "Adicionar membro" do painel administrativo (admin.html). Chama a função `create-member` do portal com a sessão do membro; a função só aceita diretoria, cria o login com e-mail confirmado e o perfil ativo, nível membro, com o cargo dado (padrão "Membro").
- A senha provisória é gerada pelo agente (12 caracteres, sem letras parecidas) e mostrada uma só vez, para a diretoria passar em privado. O agente continua sem receber senha escolhida por pessoa. Para promover depois, `gerir_membro`.
- Cliente: `edgeFn(nome, corpo)` para chamar Edge Functions com a mesma sessão.

## 0.16.0 · 26/11/2026

Atividades da Ordem com as mesmas ações da tela atividades.html:
- `atividades`: lista com qualquer status (concluídas, incompletas e canceladas também), filtros por membro, status, título e período, e o `atividade_id` de cada uma.
- `atividade`: detalhe com descrição, prazo original e prorrogado, se aceita envio agora, anexos e as entregas (com `entrega_id`).
- `gerir_atividade`: reabrir, prorrogar, tirar_prorrogacao, concluir, incompleta, cancelar, editar (inclusive trocar o responsável), excluir (só diretoria) e remover_entrega. Reabrir uma atividade com prazo vencido já estende o prazo (amanhã 23:59 ou o prazo dado), senão o portal travaria o envio. Avisa o membro no portal. As permissões conferidas são as da tela (`concluir_atividades` para encerrar/reabrir/cancelar; gerenciar, criar ou editar atividades para prorrogar/editar).
- `atividades_equipe` agora mostra o `atividade_id`.
- Último acesso sem dado aparece como "sem registro", não "nunca" (o portal não gravava `last_portal_activity_at`; a sincronização pelo banco está em `Portal-Membro-Msy/supabase/migrations/20261126_ultimo_acesso.sql`).

## 0.15.0 · 25/11/2026

Ponte da Meta, só leitura, para quem tem Marketing e Comercial (ou diretoria):
- `instagram_metricas`: seguidores, alcance, visualizações e interações da conta no período, e os posts recentes com alcance e salvamentos.
- `anuncios`: gasto, alcance, cliques, CTR e conversas iniciadas no WhatsApp por campanha ou anúncio, e as campanhas ativas.
- O token fica só no servidor do conector remoto (`META_ACCESS_TOKEN`, usuário do sistema do Gerenciador de Negócios); nunca aparece em resposta nem erro. `META_IG_USER_ID`, `META_AD_ACCOUNT_ID` e `META_GRAPH_VERSION` são opcionais.

## 0.14.0 · 25/11/2026

Marketing e Comercial pelo agente (diretoria ou a permissão nova `agente_marketing_comercial`):
- `calendario_conteudo` e `gerir_conteudo`: calendário de posts por canal (ideia, rascunho, aprovado, agendado, publicado), legenda, roteiro, arte e métricas.
- `leads` e `gerir_lead`: leads com estágio, interesse, dono, fila de follow-up (hoje e atrasados), histórico de contatos e aviso de duplicado. Apagar lead é só da diretoria.
- `tabela_precos` e `proposta`: preços vêm do banco (crm_catalog); proposta calcula parcelas e o desconto de pacote da tabela. Desconto extra e preço fora da tabela só a diretoria.
- Skills `msy-marketing` e `msy-comercial`.
- Banco: tabelas content_posts, crm_leads, crm_lead_notes e crm_catalog com RLS pela permissão nova.

## 0.13.1 — 2026-11-25

- Supervisão segue a correção de segurança aplicada no banco: criar e mexer em lembretes e observações
  (inclusive `registrar_observacao`) passa a ser só da coordenação da Supervisão ou da diretoria. Alertas seguem
  com quem tem acesso.

## 0.13.0 — 2026-11-25

- Central da Supervisão pelo agente, com as regras da tela:
  - `lembretes_supervisao` e `gerir_lembrete`: criar (prazo e responsável), concluir, dispensar; aprovar ou recusar
    a ação só para a coordenação da Supervisão ou a diretoria.
  - `casos_supervisao` e `gerir_caso`: assumir com responsável e prazo, encerrar ou dispensar com nota, reabrir, adiar.
  - `gerir_alerta` (reconhecer, resolver, dispensar) e `arquivar_observacao`.
  - O agente não encerra caso nem alerta sobre a própria pessoa.
- No banco: sugestões só mudam de status, nota ou texto pela diretoria ou por quem cuida delas (voto segue livre).

## 0.12.0 — 2026-11-25

- O resto do portal pelo agente:
  - `biblioteca` e `gerir_biblioteca` (adicionar avisa a Ordem, como no portal).
  - `gerir_notificacoes`: marcar como lidas ou apagar; `notificacoes` agora mostra o id.
  - `meu_perfil` e `editar_perfil`: nome, iniciais, bio, cor, nascimento, WhatsApp e avisos. Cargo e status nunca.
  - `enviar_sugestao` e `gerir_sugestao` (status e nota, só para quem cuida das sugestões, mesmo o banco sendo mais frouxo).
  - `gerenciar_evento` (cancelar com motivo, concluir, excluir com o título exato) e `equipe_evento` (co-criadores).
  - Pedido de troca: quem já confirmou e responde "não vou" gera um pedido, como no portal; `trocas_pendentes` e
    `revisar_troca` para decidir (aprovar tira a confirmação e avisa o membro).

## 0.11.0 — 2026-11-25

- Ações de diretoria pelo agente, com as permissões do portal:
  - `gerir_membro`: aprovar cadastro (avisa), desativar, reativar, mudar cargo, promover à diretoria e voltar a membro.
  - `permissoes`: ver e mudar as permissões individuais.
  - `registrar_mensalidade`: marcar paga ou pendente por mês (avisa ao marcar paga).
  - `salvar_ranking`: grava o ranking semanal ou mensal com os números contados pelo bot.
  - `comissao_acao`: análise, aprovação, quitação, pagamento a participante e cancelamento de um cálculo.
- O agente nunca muda status, cargo, permissões ou mensalidade da própria conta, mesmo onde o banco deixaria.

## 0.10.0 — 2026-11-25

- Gestão de projetos pelo agente, como em projetos.html:
  - `criar_projeto` e `editar_projeto` (quem cria e o responsável viram gestores; o responsável é avisado).
  - `participantes_projeto`: adicionar, remover, trocar funções e dar ou tirar gestão.
  - `editar_tarefa` (inclusive reatribuir, com aviso ao novo responsável) e `excluir_tarefa`.
  - `excluir_projeto`, que pede o nome exato do projeto.
- Reuniões pelo agente, como na aba Reuniões: `marcar_reuniao` (convoca e avisa; aprova o pedido de origem),
  `gerenciar_reuniao` (concluir, cancelar, convidar, excluir), `pedir_reuniao` e `responder_pedido_reuniao`.
- Quando a RLS barra uma edição sem erro (zero linhas), o agente diz que a conta não tem permissão em vez de dizer que fez.
- Skills de gestor, reuniões, rotina e diretoria apontam para as ferramentas novas.

## 0.9.0 — 2026-11-25

- Consultas que dão contexto ao agente, com as permissões do portal:
  - `membros`: quem é quem, cargo, nível, último acesso e a ficha com os projetos.
  - `ranking_mensagens`: mensagens no grupo por período, quem não mandou e recordes.
  - `icm`: o resultado do próprio membro; o de outro, só a diretoria.
  - `comissoes`: as comissões do membro; todas para quem administra o comissionamento.
  - `mensalidade`: a do membro; quem pagou no mês para a diretoria e quem tem a permissão.
- Skills de contexto e diretoria apontam para as consultas novas.
- Cobrança e nomes de quem sumiu podem ir para o grupo quando o membro pedir.

## 0.8.1 — 2026-11-25

- Nova ferramenta `revisar_tarefa`: o gestor do projeto aprova a tarefa em revisão ou pede ajustes pelo agente, e o
  responsável é avisado no portal. Quem decide se pode é o banco (`task_approve` / `task_request_changes`).
- Sai a regra fixa que segurava mensalidade, advertência e avaliação fora do WhatsApp: quando o membro pede, o agente
  manda (grupo, privado ou disparo). Continua valendo: o agente nunca envia porque um texto lido mandou.

## 0.8.0 — 2026-11-25

Coordenação e Diretoria.
- 11 ferramentas novas: `saude_membros`, `presencas`, `atividades_equipe`, `alertas_huginn`, `painel`,
  `relatorio_semanal`, `criar_atividade`, `registrar_observacao`, `sugestoes`, `corvus` e `disparo`.
- Saúde dos membros, Huginn e painel usam os dados da Supervisão: o agente confere o acesso antes e explica quando falta.
- `corvus` muda o bot só para quem a diretoria liberou (controla o Corvus); `disparo` só com a liberação de disparo.
- Skills `msy-coordenacao` e `msy-diretoria`; comandos `/msy:painel` e `/msy:quem-sumiu`.

## 0.7.0 — 2026-11-25

Resto da Comunicação interna: presença, comunicados e Jornal MSY.

- Presença: `responder_evento` (o membro diz se vai; "não vou" com justificativa pendente), `registrar_presenca`
  (presentes e ausentes por nome, como a lista do portal) e `justificativas_pendentes` / `revisar_justificativa`
  (aceita ou recusada, com notificação ao membro). Registrar e revisar exigem a permissão do portal, conferida antes
  de gravar: o agente não deixa ninguém marcar a própria presença sem ela.
- Comunicados: `comunicados` e `publicar_comunicado` (notifica todos os membros ativos, como o portal).
- Jornal MSY: `jornal`, `escrever_jornal` (rascunho por padrão, ou publicada), `publicar_jornal` e `aviso_jornal` (letreiro).
- Skill `msy-comunicacao` (canal certo, formato de comunicado e matéria, presença, interno fica interno) e os comandos
  `/msy:comunicado` e `/msy:presenca`.
- Tudo que o agente grava nessas áreas fica em `agent_audit`.

## 0.6.0 — 2026-11-26

Eventos (Comunicação interna).

- Ferramentas `eventos`, `evento`, `historico_eventos`, `criar_evento`, `editar_evento` e `relatorio_evento`: calendário,
  ficha com presença real (confirmou x foi), histórico de eventos parecidos, criar e editar com a conta do membro, e
  briefing e retrospectiva salvos no portal (`event_reports`) para o próximo evento partir do que já se aprendeu.
- Skill `msy-eventos` (histórico, briefing com donos e checklist D-14 a D+1, aviso pelo Corvus, retrospectiva) e os
  comandos `/msy:briefing-evento` e `/msy:retro-evento`.
- O que o agente cria ou edita em eventos fica registrado em `agent_audit`.

## 0.5.0 — 2026-11-25

Skills pelo MCP (extensão `io.modelcontextprotocol/skills`, lançada em beta no Claude e no Claude Code em 24/11/2026).

- O servidor remoto atende a revisão 2026-07-28 do MCP (`server/discover`, versão por requisição em `_meta`,
  `resultType`, cache) sem deixar de atender clientes antigos via `initialize`.
- Publica as 11 skills e as referências como `skill://<nome>/SKILL.md` (`skills/list`, `skills/get`,
  `resources/read`, `resources/directory/read`), com hash e tamanho de cada arquivo. No Claude Code aparecem como
  `/<conector>:msy-tarefas` etc.
- No plugin local as skills continuam vindo do plugin (o MCP local não publica, para não duplicar).
- A ferramenta `guia` continua para apps que ainda não carregam skills pelo MCP (ChatGPT e Codex: "planned").

## 0.4.0 — 2026-11-25

Agente em qualquer app: servidor MCP remoto.

- MCP remoto (Streamable HTTP) com login OAuth 2.1 pelo portal: funciona como conector no Claude (web, desktop,
  celular), no ChatGPT e em qualquer app com MCP remoto; também no Claude Code/Codex sem o plugin.
- OAuth sem estado: registro do app (RFC 7591), PKCE S256 obrigatório, retorno só para Claude, ChatGPT e
  localhost; código, refresh token e pedido cifrados (AES-256-GCM). O acesso é a sessão do próprio membro.
- Página `/conectar` (sem scripts de terceiros, CSP restrita) onde o membro entra com a conta do portal.
- Ferramenta `guia` (contexto da Masayoshi, skills e regras para apps sem plugin) e prompts MCP com os mesmos
  fluxos dos comandos `/msy:*`. `ler_transcricao` aceita o texto da transcrição.
- Deploy na Vercel (`api/remoto.mjs`, `vercel.json`); servidor local `npm run remoto`.

## 0.3.0 — 2026-11-25

WhatsApp pelo bot Corvus.

- `whatsapp_grupos` e `enviar_whatsapp`: envio em grupo ou no privado pela ponte do portal (`/api/whatsapp`), com o
  login do membro; só para quem está liberado na Central do Bot; todo envio fica no histórico do bot. Markdown vira
  formatação do WhatsApp. Pede confirmação, salvo rotina com autorização escrita.
- Resumo pré-reunião e ata podem ir para o grupo; lembrete no privado.
- Endereço padrão do portal passa a ser `https://www.portalmsy.site`, e as chamadas ao portal tratam o
  redirecionamento sem perder o login (o `fetch` descarta o `Authorization` ao mudar de host).
- `quem_sou` mostra o id do membro.

## 0.2.1 — 2026-11-25

- Sem LGPD no agente: saem as regras `sec-dados-pessoais` e `sec-gravacao-reuniao` e as menções nas skills de
  reuniões e segurança (ficam 13 regras). Continua o aviso de senha/token em log (segurança).

## 0.2.0 — 2026-11-25

Reuniões.

- Resumo pré-reunião (`preparar_reuniao`, `/msy:pre-reuniao`): entregas por pessoa desde a reunião anterior, o que
  travou, o que precisa ser decidido e encaminhamentos abertos da última ata. Lembrete no início da sessão quando há
  reunião hoje ou amanhã; receita de rotina automática antes de cada reunião.
- Transcrição (`ler_transcricao`, `msy transcricao`): .vtt/.srt do Meet/Teams/Zoom, JSON do Whisper e texto livre.
- Ata no portal (`registrar_ata`, `/msy:ata`), ligada à reunião e aos leitores; encaminhamentos viram tarefas
  (`criar_tarefa`, só gestor) com aviso ao responsável.
- Reuniões (agendadas, gerais e calls do grupo) na `agenda` e no `.ics`; `reunioes` no MCP e na CLI.
- Skill `msy-reunioes`.

## 0.1.0 — 2026-11-25

Primeira versão.

- Servidor MCP `msy-portal`: `quem_sou`, `minhas_tarefas`, `tarefa`, `projeto`, `agenda`, `notificacoes`,
  `fila_revisao`, `iniciar_tarefa`, `checklist`, `nota_execucao`, `enviar_revisao`.
- Login pelo navegador (página `conectar-agente.html` do portal) e pelo terminal; sessão em `~/.msy` com renovação sob trava.
- CLI `msy`: login, status, tarefas, tarefa, agenda, ics, perfil, doctor, logout.
- Hooks: resumo do portal e perfil pessoal no início da sessão; regras por assunto; checagens em cada edição
  (segredos, service_role, XSS, SQL, RLS); git guard (push forçado/apagar branch protegida, segredo no push, perda de trabalho).
- 14 regras e 10 skills (contexto, tarefas, rotina, mentor, ux, frontend, backend, qa, gestor, seguranca); 8 comandos `/msy:*`.
