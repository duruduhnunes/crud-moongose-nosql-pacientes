PACIENTES API - CRUD COM NESTJS + MONGOOSE
API REST para gerenciamento de pacientes, desenvolvida como projeto de estudo com NestJS, TypeScript e MongoDB via Mongoose.

-TECNOLOGIAS:

NestJS — framework Node.js
TypeScript
MongoDB + Mongoose
dotenv / @nestjs/config

-FUNCIONALIDADES:

Cadastro de pacientes com validação de CPF (11 dígitos, único)
Busca por CPF
Listagem de todos os pacientes
Atualização de dados por ID
Remoção por ID
Tratamento de erros com status HTTP adequados (400, 404, 409)
Timestamps automáticos (createdAt, updatedAt)

-ENDPOINTS:


Método	Rota	Descrição
POST	/pacientes	Cadastrar paciente

GET	/pacientes	Listar todos

GET	/pacientes/:cpf	Buscar por CPF

PUT	/pacientes/:id	Atualizar por ID

DELETE	/pacientes/:id	Remover por ID
