## Projeto *Moments*

Esse foi mais um projeto desenvolvido com Angular, com uma estrutura mais robusta, fazendo o frontend utilizando uma forma de aplicação modular, mas com o desenvolvimento componentizado e requisições com a API construída através do Adonis, disponibilizado pelo Matheus Battisti - Horda de Codar e PD CASE Informática LTDA.

## Funcionamento *Moments*

Para funcionar o projeto e ver como todo fluxo do projeto funciona, primeiramente é recomendado que você utilize o node na versão 16.20.2 e o Angular na versão 13.1, pois foi utilizada a forma de aplicação modular.

Instale o NVM na sua máquina e o utilize para realizar a troca de versão do node, executando o comando:

- nvm install ```version```
- nvm use ```version```

Instale o Angular na versão recomendada usando o comando (Certifique-se de que o gerenciador de pacotes do node *npm* esteja instalado):

- ```npx @angular/cli@13.1 new Angular --skip-git```

Caso queira criar um novo componente dentro da pasta *components*, utilize o comando:

- ```npx ng generate component components/nome-do-componente``` (sem o CLI instalado)
- ```ng generate component components/nome-do-componente``` (Com o CLI instalado)

## Inicialização *Moments*

Para rodar o frontend do Projeto, execute o comando no terminal:

- cd frontend
- npx ng serve (Para quem não instalou o CLI)
- ng serve (Para quem instalou o CLI)

Para rodar o backend do Projeto, execute o comando no terminal:

- cd backend
-  node ace serve

## Tecnologias Utilizadas *Moments*

- Angular
- Node
- TypeScript
- Adonis
- SQLite
- HTML
- CSS
- TypeScript
- Postman
- Git

## Estrutura de arquivos *Moments*

```
PD-Moments/
└── moments/
    ├── backend/                      # API em AdonisJS
    │   ├── app/
    │   │   ├── Controllers/Http/     # Lógica das requisições
    │   │   ├── Exceptions/           # Tratamento de erros
    │   │   └── Models/               # Modelos Moment e Comment
    │   ├── config/                   # Configurações (CORS, banco etc.)
    │   ├── database/
    │   │   └── migrations/           # Criação das tabelas
    │   ├── start/
    │   │   └── routes.ts             # Rotas da API
    │   └── .env.example              # Modelo das variáveis de ambiente
    │
    └── frontend/                     # Aplicação em Angular
        └── src/
            ├── app/
            │   ├── components/
            │   │   ├── footer/       # footer da aplicação
            │   │   ├── header/       # header da aplicação
            │   │   ├── messages/     # Mensagens de aviso
            │   │   ├── moments-form/ # Formulário de criar e editar
            │   │   └── pages/
            │   │       ├── about/    # Página sobre
            │   │       ├── edit-moment/ # Página de formulário para edição do momento
            │   │       ├── home/     # Página que exibe os cards de momentos
            │   │       ├── moment/   # Detalhes e comentários
            │   │       └── new-moment/
            │   ├── services/         # Comunicação com a API e mensagens
            │   ├── app-routing.module.ts # Mapa de navegação
            │   ├── app.module.ts     # Organiza e registra módulos e componentes
            │   ├── Comment.ts        # Interfaces
            │   ├── Moment.ts         # Interfaces
            │   └── Response.ts       # Interfaces
            ├── assets/               # Logos e ícones
            ├── environments/         # URL da API
            └── styles.css            # Estilos globais
```
