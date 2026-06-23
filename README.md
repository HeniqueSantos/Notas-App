# 📝 Notas App — Fullstack com Spring Boot + React

Sistema de bloco de notas com autenticação completa. Cada usuário tem sua conta e suas próprias notas, protegidas por JWT.

---

## Sobre o projeto

Projeto fullstack desenvolvido do zero durante o aprendizado de Java e Spring Boot. O backend expõe uma API REST segura com autenticação JWT, e o frontend em React consome essa API com uma interface dark mode moderna.

---

## Funcionalidades

- Cadastro e login de usuários
- Senhas criptografadas com BCrypt
- Autenticação via token JWT
- Cada usuário acessa só as próprias notas
- Criar, visualizar e editar notas
- Edição inline — clica no título ou conteúdo e edita direto
- Interface estilo Notion com sidebar

---

## Stack

**Backend**
- Java 17
- Spring Boot 3
- Spring Security + JWT
- Spring Data JPA + Hibernate
- PostgreSQL
- BCrypt
- Lombok

**Frontend**
- React + Vite
- React Router DOM
- Tailwind CSS
- Fetch API

---

## Arquitetura

```
notas-frontend/         ← React (Vite + Tailwind)
notas-api/              ← Spring Boot (API REST)
    ├── controller/     ← AuthController, NotaController
    ├── service/        ← UsuarioService, NotaService
    ├── repository/     ← JPA Repositories
    ├── model/          ← Usuario, Nota
    └── security/       ← JwtUtil, JwtFilter, SecurityConfig
```

---

## Fluxo de autenticação

```
1. POST /auth/registrar  → cria conta com senha criptografada
2. POST /auth/login      → valida credenciais → retorna token JWT
3. React guarda token no localStorage
4. Toda requisição envia o token no header Authorization
5. JwtFilter valida o token antes de liberar acesso às notas
```

---

## Endpoints

| Método | Rota | Descrição | Autenticação |
|---|---|---|---|
| POST | `/auth/registrar` | Cria novo usuário | Pública |
| POST | `/auth/login` | Login, retorna token + id | Pública |
| GET | `/notas/{usuarioId}` | Lista notas do usuário | JWT |
| POST | `/notas` | Cria nova nota | JWT |
| PUT | `/notas/{id}` | Edita nota | JWT |
| DELETE | `/notas/{id}` | Remove nota | JWT |

---

## Como rodar

### Pré-requisitos

- JDK 17+
- Node.js 18+
- PostgreSQL rodando localmente

### Backend

```bash
# Cria o banco no PostgreSQL
CREATE DATABASE notasdb;

# Abre o projeto notas-api no IntelliJ
# Configura o application.yml com suas credenciais
# Roda a aplicação — Spring cria as tabelas automaticamente
```

`application.yml`:
```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/notasdb
    username: postgres
    password: suasenha
  jpa:
    hibernate:
      ddl-auto: update
```

### Frontend

```bash
cd notas-frontend
npm install
npm run dev
```

Acessa: `http://localhost:5173`

---

## Conceitos praticados

| Conceito | Onde aparece |
|---|---|
| Spring Security | Proteção de rotas |
| JWT | Autenticação stateless |
| BCrypt | Criptografia de senhas |
| @OneToMany / @ManyToOne | Relacionamento Usuario → Notas |
| JPA Repository | Acesso ao banco |
| React Router | Navegação entre páginas |
| localStorage | Persistência do token |
| Tailwind CSS | Estilização |

---

## Autor

Desenvolvido durante o aprendizado de Java + Spring Boot como projeto de portfólio.
