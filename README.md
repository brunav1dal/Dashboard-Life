# Life Dashboard

Sistema pessoal de metas e produtividade com um galinheiro 3D interativo. Cada área da vida possui uma galinha que evolui do ovo à fase adulta conforme suas metas são concluídas.

O planejamento inicial é para **2027**, com navegação entre anos e semanas. O projeto também serve como espaço de aprendizado em engenharia de software.

**Status: Fase 1 — MVP local.** Autenticação, banco de dados e sincronização ainda não estão implementados.

## Funcionalidades

- **Dashboard:** progresso anual, metas em andamento, atrasos, gráfico por área, foco da semana, próximos prazos e tarefas do mês.
- **Metas anuais:** cadastro, edição, exclusão com confirmação, categoria, prioridade, prazo e indicador de sucesso.
- **Progresso:** cálculo por entregas ponderadas ou indicador quantitativo, com histórico das mudanças de percentual.
- **Planejamento semanal:** tarefas vinculadas a metas, conclusão, reabertura e reagendamento.
- **Áreas da vida:** sete categorias iniciais e cadastro de novas áreas.
- **Galinheiro 3D:** cena em tela cheia, seleção direta dos personagens, cores personalizáveis e evolução individual por área.
- **Backups:** exportação JSON e importação com validação e confirmação.
- **Interface responsiva:** adaptação a desktop e celular, com preferência por movimento reduzido respeitada.

As áreas iniciais são Acadêmico, Carreira e tecnologia, Financeiro, Idiomas, Projetos pessoais, Viagens e experiências e Organização da rotina. Metas e tarefas começam vazias.

## Tecnologias

| Tecnologia                | Responsabilidade                                   |
| ------------------------- | -------------------------------------------------- |
| Next.js 16 + React 19     | Aplicação com App Router e componentes interativos |
| TypeScript                | Contratos de dados e verificação de tipos          |
| Tailwind CSS 4 + CSS      | Estilos e responsividade                           |
| Three.js                  | Modelos, iluminação, sombras e interação 3D        |
| Recharts                  | Gráfico de progresso por categoria                 |
| Lucide React              | Ícones                                             |
| Node.js Test Runner + tsx | Testes das regras de negócio                       |
| Prettier                  | Formatação                                         |

As versões exatas das dependências estão em [pnpm-lock.yaml](pnpm-lock.yaml).

## Executar localmente

### Requisitos

- **Node.js 20.9 ou superior.** O desenvolvimento foi verificado com Node.js 24.
- **pnpm 11.25.0**, versão usada no projeto.
- Navegador moderno com WebGL para exibir o galinheiro 3D.

Consulte a instalação oficial do [Node.js](https://nodejs.org/en/download) e do [pnpm](https://pnpm.io/installation), se necessário.

### Instalação e desenvolvimento

```sh
git clone https://github.com/brunav1dal/Dashboard-Life.git
cd Dashboard-Life
pnpm install --frozen-lockfile
pnpm dev
```

Abra [http://127.0.0.1:3000](http://127.0.0.1:3000).

Se já possui a pasta do projeto, execute apenas os comandos `pnpm` nela. **Nenhuma credencial ou variável de ambiente é necessária para o MVP atual.**

### Produção local

```sh
pnpm build
pnpm start
```

O servidor usa o mesmo endereço. Encerre o servidor de desenvolvimento antes de usar a mesma porta.

### Comandos

| Comando             | O que faz                             |
| ------------------- | ------------------------------------- |
| `pnpm dev`          | Inicia o desenvolvimento              |
| `pnpm build`        | Gera a versão de produção             |
| `pnpm start`        | Serve o build de produção             |
| `pnpm test`         | Executa os testes                     |
| `pnpm typecheck`    | Verifica tipos sem gerar código       |
| `pnpm format:check` | Confere a formatação                  |
| `pnpm format`       | Formata código, testes e documentação |

Execute `typecheck` e `build` em sequência: a limpeza do build pode remover arquivos de tipos que uma verificação simultânea esteja lendo.

## Primeiros passos

1. Escolha o ano de planejamento no topo.
2. Use **Nova meta** para cadastrar um objetivo, sua área e o modelo de progresso.
3. Em **Minha semana**, crie tarefas vinculadas à meta e defina o peso de cada entrega.
4. Conclua tarefas para atualizar metas por entregas. Para metas quantitativas, edite o valor atual na própria meta.
5. Clique em uma galinha ou escolha uma área para personalizar a cor.
6. Use o ícone de download junto de **Nova meta** para exportar um backup. A importação fica em **Configurações**.

## Regras de progresso

### Metas por entregas

```text
progresso = soma dos pesos concluídos / soma dos pesos cadastrados × 100
```

Uma entrega de peso 3 representa três vezes uma entrega de peso 1. Concluir a entrega de peso 1 entre duas entregas de pesos 1 e 3 resulta em **25%**.

Sem entregas, o progresso é zero. Adicionar ou excluir tarefas muda o total planejado e pode alterar o percentual. As tarefas devem representar as entregas necessárias para alcançar a meta.

### Metas quantitativas

```text
progresso = (valor atual − valor inicial) / (valor desejado − valor inicial) × 100
```

O resultado fica limitado entre 0% e 100%. Exemplo: economizar R$ 2.000 de uma meta de R$ 6.000, partindo de zero, representa **33,3%**.

O valor desejado deve ser maior que o inicial. Para acompanhar uma redução, use um indicador crescente, como “valor da dívida quitado”. Concluir tarefas de uma meta quantitativa não altera seu valor atual, evitando contagem duplicada.

### Progresso anual e evolução das galinhas

O indicador **Progresso do ano** é a média dos percentuais das metas do ano selecionado, com peso igual para cada meta.

A galinha representa a **proporção de metas inteiramente concluídas na sua área**. Três metas concluídas entre dez metas daquela área representam 30% de evolução.

| Percentual concluído | Fase         |
| -------------------- | ------------ |
| 0% a menos de 25%    | Ovo          |
| 25% a menos de 50%   | Ovo rachando |
| 50% a menos de 75%   | Nascimento   |
| 75% a menos de 100%  | Pintinho     |
| 100%                 | Galinha      |

Uma área sem metas começa no ovo. Reabrir metas pode fazer o personagem voltar de fase. **Ver como fica adulta** mostra uma prévia sem alterar os resultados.

## Galinheiro 3D

A visão geral usa uma única cena Three.js como fundo, ocupando a janela do navegador. A navegação fica sobre a cena; os cards aparecem como balões depois de um trecho inicial livre de rolagem.

- Clique diretamente nos personagens para selecionar a área e abrir a personalização.
- Escolha uma cor da paleta ou uma cor personalizada. A cor fica salva e acompanha o backup.
- Use **Girar** e **Dar um pulinho** para interagir.
- A seleção e a prévia adulta são temporárias; a cor personalizada é persistente.
- Arrastos e cancelamentos são separados dos cliques para evitar seleção durante a rolagem.

O renderizador é carregado sob demanda e libera seus recursos ao sair da tela. Se WebGL estiver indisponível, a interface avisa e mantém os controles de áreas e cores disponíveis com uma ilustração alternativa.

## Estrutura do projeto

```text
src/
  app/           Rotas, layout e estilos globais
  components/    Dashboard, formulários, gráficos e interface do galinheiro
  hooks/         Estado compartilhado e coordenação das alterações
  lib/           Progresso, datas, evolução e construção da cena 3D
  services/      Validação e persistência dos dados
  types/         Tipos das entidades
tests/           Testes das regras de negócio
docs/            Arquitetura e registros de verificação
```

Uma alteração segue o fluxo **formulário → estado compartilhado → validação → armazenamento → atualização da tela**. A interface só mostra uma mudança como salva após a gravação ter sucesso.

Essa separação permite substituir a persistência local por um serviço de banco de dados em uma etapa futura, preservando os cálculos de progresso.

## Dados e limitações atuais

Os dados ficam no `localStorage`, na chave `life-dashboard:v1`, associados ao navegador e à origem da aplicação. Arquivos importados são validados antes de substituir o conjunto local.

- Ainda não há autenticação, Supabase ou sincronização entre dispositivos.
- Limpar o navegador ou trocar de perfil, dispositivo, porta ou endereço pode tornar os dados locais indisponíveis naquele acesso. **Exporte backups regularmente.**
- Evite editar o mesmo planejamento em várias abas: a última gravação pode substituir uma anterior.
- Importar um backup substitui os dados; não realiza mesclagem.
- Metas mensais, hábitos, calendário, revisões e relatórios avançados ainda estão no roadmap.
- O histórico registra mudanças de percentual; não é uma auditoria completa de todas as edições.

**O GitHub guarda o código-fonte. Conectar o projeto a um repositório não sincroniza suas metas nem substitui o backup JSON.**

## Repositório e fluxo Git

Repositório: [brunav1dal/Dashboard-Life](https://github.com/brunav1dal/Dashboard-Life).

Para conferir a conexão local:

```sh
git remote -v
git status
```

O remoto `origin` deve apontar para `https://github.com/brunav1dal/Dashboard-Life.git`. Para as próximas alterações, use uma branch de trabalho, registre um commit e envie essa branch:

```sh
git switch -c codex/nome-da-alteracao
git add CAMINHOS_DOS_ARQUIVOS
git commit -m "Descreve a alteração"
git push -u origin HEAD
```

Substitua o nome da branch e os caminhos pelos valores da sua alteração. Abra um pull request para revisar antes de integrar à branch principal.

A autenticação deve ocorrer pelo fluxo do GitHub, por SSH ou pelo gerenciador de credenciais. Não coloque tokens na URL do remoto, no código ou em arquivos versionados. Dependências, builds, arquivos `.env` e backups pessoais estão excluídos pelo `.gitignore`.

Referência: [documentação oficial para adicionar código local ao GitHub](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github).

## Roadmap

| Etapa                   | Situação e escopo                                                                                  |
| ----------------------- | -------------------------------------------------------------------------------------------------- |
| Fase 1 — MVP            | Implementada: dashboard, metas, áreas, tarefas semanais, progresso, galinheiro 3D e backups locais |
| Fase 2 — Banco de dados | Planejada: Supabase Auth, PostgreSQL, Row Level Security e sincronização                           |
| Fase 3 — Planejamento   | Planejada: metas mensais, hierarquia anual/mensal, hábitos, calendário e revisões                  |
| Fase 4 — Relatórios     | Planejada: evolução histórica e comparação entre planejamento e execução                           |
| Fase 5 — Expansão       | Planejada: Google Calendar, notificações e exportação de relatórios                                |

A hospedagem na Vercel está prevista para uma etapa posterior.

## Verificação e documentação

Os testes cobrem pesos das entregas, indicadores quantitativos, atrasos, semanas que atravessam anos, fases de evolução, isolamento entre áreas e validação de backups e cores.

- [Arquitetura e decisões técnicas](docs/arquitetura.md)
- [Resultados e limites das verificações](docs/verificacao.md)

### Documentação oficial

- [Next.js — instalação](https://nextjs.org/docs/app/getting-started/installation)
- [Next.js — Server e Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [React — compartilhamento de estado](https://react.dev/learn/sharing-state-between-components)
- [TypeScript — tipos](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
- [Tailwind CSS com Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
- [Three.js](https://threejs.org/docs/)
- [Recharts](https://recharts.github.io/en-US/examples/)
- [Supabase — Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
