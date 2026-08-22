# API Escola

API REST de estudo para gerenciamento de funcionários e estudantes. O projeto foi desenvolvido com Node.js, Express, Sequelize e MySQL.

## Tecnologias

- Node.js;
- Express 5;
- Sequelize 6;
- MySQL;
- mysql2;
- CORS.

## Funcionalidades

- cadastrar, listar, consultar, atualizar e excluir funcionários;
- cadastrar, listar, consultar, atualizar e excluir estudantes;
- persistir os dados em um banco MySQL;
- retornar respostas em JSON.

## Estrutura

```text
api_retrofit/
├── db.js                         # Configuração da conexão Sequelize
├── server.js                     # Inicialização da API
├── escolasql.sql                 # Script do banco e dados iniciais
├── models/
│   ├── Estudante.js              # Modelo da tabela estudantes
│   └── Funcionario.js            # Modelo da tabela funcionario
└── routes/
    ├── EstudanteControl.js       # Rotas de estudantes
    └── FuncionarioControl.js     # Rotas de funcionários
```

## Configuração do banco

A aplicação espera um servidor MySQL local com estas configurações em `db.js`:

```text
Host: localhost
Porta: 3306
Banco: escola
Usuário: root
Senha: root
```

Execute o script `escolasql.sql` no MySQL para criar a base e as tabelas. O script inclui dados iniciais para estudantes. A criação da tabela `funcionario` está comentada no arquivo SQL; descomente esse trecho caso a tabela ainda não exista.

O projeto atualmente não usa variáveis de ambiente. Para outros dados de acesso, altere a configuração em `db.js` antes de iniciar a aplicação.

## Instalação

Na raiz do projeto, instale as dependências:

```bash
npm install
```

## Como executar

Inicie o servidor com:

```bash
node server.js
```

A API estará disponível em:

```text
http://localhost:3000
```

Resposta da rota inicial:

```http
GET /
```

```text
API Funcionário (Sequelize + CommonJS) - OK
```

## Endpoints

Os dois recursos possuem as mesmas operações CRUD.

### Funcionários

| Método   | Rota                | Descrição                    |
| -------- | ------------------- | ---------------------------- |
| `GET`    | `/funcionarios`     | Lista todos os funcionários  |
| `GET`    | `/funcionarios/:id` | Busca um funcionário pelo ID |
| `POST`   | `/funcionarios`     | Cadastra um funcionário      |
| `PUT`    | `/funcionarios/:id` | Atualiza um funcionário      |
| `DELETE` | `/funcionarios/:id` | Exclui um funcionário        |

Payload para cadastro ou atualização:

```json
{
  "nome": "Ana Silva",
  "email": "ana@teste.com",
  "senha": "123",
  "cargo": "Atendente"
}
```

### Estudantes

| Método   | Rota              | Descrição                  |
| -------- | ----------------- | -------------------------- |
| `GET`    | `/estudantes`     | Lista todos os estudantes  |
| `GET`    | `/estudantes/:id` | Busca um estudante pelo ID |
| `POST`   | `/estudantes`     | Cadastra um estudante      |
| `PUT`    | `/estudantes/:id` | Atualiza um estudante      |
| `DELETE` | `/estudantes/:id` | Exclui um estudante        |

Payload para cadastro ou atualização:

```json
{
  "nome": "Ana Julia",
  "email": "anaJu@teste.com",
  "senha": "123",
  "turma": "3B"
}
```

## Exemplos com cURL

Listar estudantes:

```bash
curl http://localhost:3000/estudantes
```

Cadastrar funcionário:

```bash
curl -X POST http://localhost:3000/funcionarios \
  -H "Content-Type: application/json" \
  -d '{"nome":"Ana Silva","email":"ana@teste.com","senha":"123","cargo":"Atendente"}'
```

Buscar um funcionário:

```bash
curl http://localhost:3000/funcionarios/1
```

Excluir um estudante:

```bash
curl -X DELETE http://localhost:3000/estudantes/1
```

## Observações

- O servidor autentica a conexão com o MySQL antes de começar a escutar na porta `3000`.
- As rotas não possuem tratamento individual para erros de banco ou validação de entrada.
- As senhas são armazenadas diretamente conforme o modelo atual; em uma aplicação real, devem ser protegidas com hash e nunca retornadas nas respostas.
- O script `npm test` ainda é apenas um placeholder e não executa testes automatizados.

## Status

Projeto de estudo sobre construção de APIs REST, operações CRUD, modelagem relacional e uso do Sequelize com MySQL.
