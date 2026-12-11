# Verificação da Fase 1

Data: 11 de dezembro de 2026.

## Atualização: tela cheia, cores vivas e telhado

- Cena ocupando a largura disponível e toda a altura da janela, sem moldura ou fundo branco na visão geral. Navegação e controles aparecem sobre o cenário.
- Balões começam após uma altura de janela mais 240 pixels no desktop e 200 pixels no celular. Conferido com alturas CSS de 472, 818 e 767 pixels; o primeiro card ficou abaixo da janela em todos esses casos.
- Paleta de penas e materiais do cenário mais saturados; cores personalizadas salvas são respeitadas. Telhado substituído por duas águas simétricas e frontão alinhado à casinha.
- Corrigida a interceptação de cliques pelos espaços transparentes do cabeçalho. Clique por coordenadas diretamente na galinha violeta selecionou Idiomas e abriu a personalização, confirmado pela interface.
- Gestos de seleção agora exigem início e fim do toque/clique no canvas, com deslocamento máximo de 8 pixels. Cancelamentos e saídas do canvas descartam a seleção; gestos físicos em celular não foram exercitados.
- Treze testes passaram; build final, TypeScript e formatação passaram. Cena inspecionada em desktop e celular, sem transbordamento horizontal e sem erros ou avisos capturados no console.

## Atualização: cenário de fundo e cards em balões

- Galinheiro 3D compartilhado como fundo dos quatro cards: áreas da vida, foco da semana, próximos prazos e tarefas do mês. O cenário usa o mesmo renderizador existente, sem duplicar cenas.
- Faixa de aviso local removida; ícone de download mantido junto de “Nova meta”. Texto “Cada área, uma companheira” removido.
- TypeScript, formatação e build de produção passaram. Alteração de composição visual, sem mudanças nas regras de progresso ou persistência.
- Layout inspecionado no navegador e em largura móvel de 354 pixels CSS, sem transbordamento horizontal. Abertura e fechamento da personalização por teclado confirmados. Nenhum erro ou aviso capturado no console durante essa conferência.

## Atualização: galinheiro 3D e cores por área

- `pnpm test`: 13 testes passaram. Os testes novos cobrem isolamento do progresso entre áreas, cores por galinha, compatibilidade de backups antigos, persistência da cor em JSON e rejeição de formatos inválidos.
- TypeScript e build de produção passaram. O build precisou de limpeza nativa de `.next`, pois diretórios temporários do OneDrive impediram a limpeza feita pelo Next.js.
- Cena WebGL renderizada e inspecionada no navegador, com sete áreas; seleção de área e prévia adulta verificadas. Alteração da cor de Projetos pessoais para lavanda confirmada após recarregar; ao final, a cor anterior foi restaurada.
- Layout móvel inspecionado, sem transbordamento horizontal na largura CSS reportada de 354 pixels.
- Um aviso sobre `PCFSoftShadowMap` foi identificado e a configuração foi atualizada para `PCFShadowMap`.
- Limites: sem teste em dispositivos físicos ou medição formal de desempenho; seleção por controles HTML foi exercitada, sem cobertura automatizada completa do clique em cada modelo 3D. A aplicação contém alternativa explícita caso WebGL não esteja disponível.

## Atualização visual: evolução do ovo à galinha

- Indicador animado com cinco fases baseado na proporção de metas concluídas, incluindo estado de planejamento vazio.
- Dez testes passaram, incluindo limites de todas as fases e exigência de 100% para a galinha; TypeScript e build de produção passaram.
- Dashboard atualizado inspecionado no navegador, com a fase galinha calculada a partir da meta de verificação já existente. Verificada largura móvel sem transbordamento horizontal e sem erros ou avisos capturados no console.
- Movimentos em SVG/CSS, com desativação por `prefers-reduced-motion`; pulinho ao clicar e guia visual das fases implementados. A automação não confirmou de forma consistente as interações de clique no preview; sua verificação manual permanece recomendada. Os testes de lógica não dependem dessas interações.
- Subtítulos motivacionais repetidos removidos; datas, indicadores e instruções de formulários preservados.

## Testes de regras

`pnpm test`: **8 testes passaram**. Cobrem progresso quantitativo sem contagem de tarefas, consideração do valor inicial, limites entre 0% e 100%, pesos, isolamento entre metas, reabertura, semanas entre anos, atrasos e validação de backups.

O teste inicial de 33,3% foi ajustado para usar tolerância numérica: números de ponto flutuante podem representar a mesma fração com pequenas diferenças nas últimas casas decimais. O cálculo de negócio foi preservado.

## TypeScript e produção

`pnpm typecheck`: passou. `pnpm build`: compilação de produção e geração da rota `/` concluídas. A resposta HTTP local da versão de produção foi **200**. Nenhuma credencial ou serviço externo foi necessário.

## Navegador e persistência

Verificado pelo navegador na aplicação de produção:

- Abertura da tela vazia e dos formulários.
- Cadastro da meta **“Verificação MVP — entregas”** e de uma tarefa de verificação.
- Conclusão da tarefa, com atualização do progresso para **100%**.
- Recarregamento e recuperação da meta e da tarefa concluída.
- Navegação para o planejamento semanal.
- Nenhum erro ou aviso capturado no console durante o fluxo.

Os registros criados durante essa verificação ficam apenas no armazenamento do navegador utilizado no teste. O código não contém metas ou tarefas pré-carregadas.

## Responsividade

Aplicados perfis de desktop e celular. O navegador reportou larguras CSS de 1242 e 354 pixels, respectivamente. O conteúdo não ultrapassou a largura disponível no dashboard; o planejamento semanal também foi conferido na largura móvel. Capturas de tela foram inspecionadas. A configuração temporária de viewport foi restaurada.

Na conferência final, a automação não confirmou a abertura do menu móvel. O controle foi simplificado para o elemento HTML nativo `details`, removendo a dependência de estado React para expandir o menu. O build atualizado passou, mas a interação automatizada continuou inconclusiva, inclusive no controle nativo; esse ponto permanece pendente de verificação manual. A navegação para a semana também está disponível no botão do dashboard.

Limites: não houve teste em aparelhos físicos, teste automatizado completo de todas as interações, auditoria formal de acessibilidade, teste de múltiplas abas ou integração Supabase. Importação e exportação possuem implementação e validação de formato coberta por testes; o ciclo completo de download e reimportação não foi exercitado no navegador nesta entrega.
