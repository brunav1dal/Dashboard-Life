# Decisões e evolução

## Por que começar pela Fase 1?

Uma entrega pequena permite validar o uso diário antes de adicionar serviços e regras mais complexas. A prioridade é testar o caminho completo: criar meta → cadastrar entregas → concluir tarefa → ver progresso → recuperar os dados após recarregar.

## Como uma alteração chega à tela

1. O formulário usa controles HTML com campos obrigatórios, datas e números.
2. O componente cria uma entidade tipada com UUID e timestamps.
3. O hook calcula mudanças de percentual e prepara o histórico.
4. O serviço valida também relacionamentos e grava o conjunto.
5. Apenas após o sucesso, o React recebe o novo estado e atualiza os componentes.

É uma operação local, não uma transação de banco. Essa fronteira explícita ajuda a futura substituição por um repositório assíncrono com transações no PostgreSQL. A interface do serviço precisará evoluir para operações por entidade e tratamento de concorrência na Fase 2.

## Modelo atual

`Category` → várias `Goal`; `Goal` → várias `Task` e `ProgressEntry`. Cada tarefa pertence a uma única meta. Cada meta e tarefa têm data de criação e atualização. Histórico registra mudanças de percentual, não é um log de auditoria completo de todas as edições e reagendamentos.

## Modelo planejado para o Supabase — ainda não implementado

| Entidade            | Responsabilidade                                                    |
| ------------------- | ------------------------------------------------------------------- |
| users               | Perfil ligado a auth.users; identidade gerida pelo Supabase Auth    |
| categories          | Áreas por usuário                                                   |
| goals               | Metas, período, modelo de progresso, parent_goal_id opcional        |
| tasks               | Entregas ponderadas, meta vinculada e datas                         |
| habits / habit_logs | Definição de hábito e execução por data                             |
| milestones          | Marcos ponderados de uma meta                                       |
| weekly_plans        | Prioridades e contexto da semana                                    |
| reflections         | Revisões semanais e mensais                                         |
| events              | Prazos e compromissos; identificador externo para futura integração |
| progress_history    | Série temporal do indicador ou progresso                            |

Todas as entidades pessoais terão UUID, `user_id`, `created_at`, `updated_at`, chaves estrangeiras e restrições no banco. As relações também deverão garantir o mesmo proprietário, por exemplo com chaves estrangeiras compostas `(goal_id, user_id)`.

Na Fase 2, habilitar RLS em todas as tabelas expostas e aplicar `auth.uid() = user_id` em leitura, alteração e exclusão, além de `WITH CHECK` para inserção e atualização. Verificar com dois usuários distintos antes de liberar sincronização. Chaves administrativas nunca estarão no navegador.

Referência: [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security).

## Hierarquia futura e contagem única

Uma meta pai terá uma única estratégia: indicador próprio OU agregação ponderada de entregas/filhos. Nunca somar simultaneamente a tarefa e a meta filha que já a representa. Validar ausência de ciclos, proprietário e período dos vínculos. Metas quantitativas não herdam automaticamente progresso das tarefas. Essa regra precisa ser testada ao introduzir metas mensais, não antecipada por uma hierarquia parcial.

## Limites conscientes

Sem autenticação nesta fase; uso em um navegador confiável. Sem hábitos/calendário fictícios. A personalização do dashboard permite ocultar o gráfico durante a sessão; não há editor de widgets. As datas usam o fuso local do navegador. As metas quantitativas são crescentes. Os formulários não permitem mudar o ano de uma meta existente; escolha o ano antes de cadastrá-la.
