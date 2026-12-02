# Dashboard Obras

Esse site é um dashboard para pequenos contrutores conseguirem gerenciar varias obras ao mesmo tempo

## Tecnologias Utilizadas
- NextJS
- ReactJS
- React Hook Form
- Zod
- TypeScript
- Neon
- PostgreeSQL
- Prisma
- Tailwindcss
- Lucide React
- cloudinary

## Funções do Site
- Um pianel que mostra as obras ativas ( local da obra, nome do cliente, data de entrega e estagio em que a obra se encontra ) 
- Um outro painel que mostra todos os materias disponiveis, a qual obras eles pertences, a qunatidade atual deles e o status ( se tém muito ou pouco no estoqeu )
- Além de ser mostrado um resumo nesse painel contendo a quantidade de itens em baixa no estoque, consumo mensal e pedidos pendentes
- Um painel sobre orçamentos, onde sera mostrado o saldo previsto x estimado e o desvio realizado de todas as obras, além do desvio realizado em cada obra individual
- Terá uma lista nesse painel mostrando a etapa do projeto, os gastos previstos e realizados, o desvio desses dois gastos e o status do projeto
- Uma pagina dedicada a ser um diário de obras, permitindo criar varias notas no mesmo dia relacionadas a outras obras, além de permitir que seja guardar fotos nessas notas

## Processo
Tudo começou quando vi uma postagem no Instagram sobre nichos para se inspirar para criar sites, sendo o tema de projeto estando nele. Vendo que esse tema daria um projeto bom e difícil de fazer, juntando com o fato de ser meu primeiro dashboard, me fez querer fazer esse projeto da certo.

O primeiro passo foi usar o Notion para juntar tudo que esse proejo iria precisar, desde as telas e suas funções até as tecnologia que eu iria usar. Após juntar tudo, testei o stitch do Google para me ajudar a criar o design das telas, em paralelo com isso, escrevi as principais funções que o site teria além das telas necessárias para faze-lo funcionar.

A escolha do NextJS se deu por dois motivos principais: Uma delas foi a familiaridade que eu já tenho com ele, o que me ajudou na hora de criar as funções do site; eu tentei usar o TanStack Start inicialmente para fazer esse projeto ( no começo eu queria tentar usar uma tecnologia que eu ainda não havia usado ), mas deu alguns problemas relacionados a submissão dos formulários, o que impossibilitaria criar a maioria das funções do site, o que me fez trocas o TanStack para o Next, pois eu já tinha conhecimento sobre o funcionamento do Next.

A escolha do PostgreSQL como banco de dados para armazenar as informações do usuário se darão por alguns fatores, dentre eles a escolha um banco de dados que fosse bom para conteúdos dinâmicos, pois as informações das obras e suas etapas iam mudar de uma hora para outra, além do fato de alterar outras informações, como matérias e orçamentos, iriam mudar o conteúdo de outras telas além da qual o usuário estava no momento, além da escolha de um que estregasse muita consistência no sistema, junto do fato dele suporta grandes quantidades de registros. O uso do Prisma foi para facilitar a integração do banco de dados com a aplicação.

A escolha do Zod e do react-hook-form foi para entregar segurança e autenticação no formulário tanto no nível do frontend ( zod e react-hook-form ) como no backend ( zod ).

O cloudinary foi uma das últimas implementações, para criar o diário de obras, eu queria entregar a funcionalidade de poder colocar fotos nas notas, pesquisando sobre isso, me sugeriram usar o cloudinary para armazenar a foto e guarda a URL dela no banco de dados para exibi-la na tela.

Para testar, eu fiz isso manualmente, criando algumas obras diferentes com dois informações diferentes para cada uma.

## Telas do Site

<div align="center">
  <img src="https://github.com/miguelAngeloSantana/Dashboard-Obras/blob/Main/screenshots/Captura%20de%20ecr%C3%A3%202026-12-02%20082438.png" />
  <img src="https://github.com/miguelAngeloSantana/Dashboard-Obras/blob/Main/screenshots/Captura%20de%20ecr%C3%A3%202026-12-02%20082454.png" />
  <img src="https://github.com/miguelAngeloSantana/Dashboard-Obras/blob/Main/screenshots/Captura%20de%20ecr%C3%A3%202026-12-02%20082508.png" />
  <img src="https://github.com/miguelAngeloSantana/Dashboard-Obras/blob/Main/screenshots/Captura%20de%20ecr%C3%A3%202026-12-02%20082523.png" />
  <img src="https://github.com/miguelAngeloSantana/Dashboard-Obras/blob/Main/screenshots/Captura%20de%20ecr%C3%A3%202026-12-02%20082537.png" />
  <img src="https://github.com/miguelAngeloSantana/Dashboard-Obras/blob/Main/screenshots/Captura%20de%20ecr%C3%A3%202026-12-02%20082556.png" />
  <img src="https://github.com/miguelAngeloSantana/Dashboard-Obras/blob/Main/screenshots/Captura%20de%20ecr%C3%A3%202026-12-02%20082613.png" />
  <img src="https://github.com/miguelAngeloSantana/Dashboard-Obras/blob/Main/screenshots/Captura%20de%20ecr%C3%A3%202026-12-02%20082628.png" />
  <img src="https://github.com/miguelAngeloSantana/Dashboard-Obras/blob/Main/screenshots/Captura%20de%20ecr%C3%A3%202026-12-02%20082636.png" />
  <img src="https://github.com/miguelAngeloSantana/Dashboard-Obras/blob/Main/screenshots/Captura%20de%20ecr%C3%A3%202026-12-02%20082656.png" />
  <img src="https://github.com/miguelAngeloSantana/Dashboard-Obras/blob/Main/screenshots/Captura%20de%20ecr%C3%A3%202026-12-01%20100032.png" />
  <img src="https://github.com/miguelAngeloSantana/Dashboard-Obras/blob/Main/screenshots/Captura%20de%20ecr%C3%A3%202026-12-02%20082724.png" />
  <img src="https://github.com/miguelAngeloSantana/Dashboard-Obras/blob/Main/screenshots/Captura%20de%20ecr%C3%A3%202026-12-02%20082749.png" />
  <img src="https://github.com/miguelAngeloSantana/Dashboard-Obras/blob/Main/screenshots/Captura%20de%20ecr%C3%A3%202026-12-02%20082804.png" />
  <img src="https://github.com/miguelAngeloSantana/Dashboard-Obras/blob/Main/screenshots/Captura%20de%20ecr%C3%A3%202026-12-02%20082845.png" />
</div>
