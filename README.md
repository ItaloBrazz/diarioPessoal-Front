# 📔 Diário Pessoal - Frontend

<div align="center">

![React](https://img.shields.io/badge/React-19.1.1-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?style=for-the-badge&logo=vite&logoColor=white)

Uma aplicação web moderna para gerenciamento de diário pessoal, desenvolvida com React e TypeScript.

[Funcionalidades](#-funcionalidades) • [Tecnologias](#-tecnologias) • [Instalação](#-instalação) • [Uso](#-uso)

</div>

---

## 📋 Sobre o Projeto

O **Diário Pessoal** é uma aplicação frontend desenvolvida para permitir que usuários criem e gerenciem suas contas de forma simples e intuitiva. A interface foi projetada com foco em uma experiência de usuário moderna e agradável, utilizando design responsivo e animações suaves.

## ✨ Funcionalidades

- ✅ **Cadastro de Usuários**: Formulário completo com validação de campos
- 🎨 **Interface Moderna**: Design elegante com gradientes animados e efeitos glassmorphism
- 📱 **Responsivo**: Adaptável para diferentes tamanhos de tela
- 🔔 **Feedback Visual**: Mensagens de sucesso e erro bem destacadas
- ⚡ **Performance**: Construído com Vite para carregamento rápido
- 🎭 **Animações Suaves**: Transições e efeitos visuais aprimorados

## 🛠 Tecnologias

### Principais
- **[React](https://react.dev/)** 19.1.1 - Biblioteca JavaScript para construção de interfaces
- **[TypeScript](https://www.typescriptlang.org/)** 5.9.3 - Superset JavaScript com tipagem estática
- **[Vite](https://vite.dev/)** 7.1.7 - Build tool e dev server de alta performance

### Bibliotecas
- **[Axios](https://axios-http.com/)** 1.13.2 - Cliente HTTP para requisições à API
- **[ESLint](https://eslint.org/)** - Linter para manter qualidade do código

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- Backend da aplicação rodando em `http://localhost:3000`

## 🚀 Instalação

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd diario-pessoal-frontend
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Configure a URL da API** (se necessário)
   
   Edite o arquivo `src/components/cadastro/cadastro.tsx` e ajuste a URL da API:
   ```typescript
   'http://localhost:3000/user/cadastro'
   ```

## 💻 Uso

### Modo de Desenvolvimento

Execute o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173` (ou outra porta indicada no terminal).

### Build para Produção

Para criar uma build otimizada:

```bash
npm run build
```

Os arquivos serão gerados na pasta `dist/`.

### Preview da Build

Para visualizar a build de produção localmente:

```bash
npm run preview
```

### Linting

Execute o linter para verificar o código:

```bash
npm run lint
```

## 📁 Estrutura do Projeto

```
diario-pessoal-frontend/
├── public/                 # Arquivos estáticos
├── src/
│   ├── assets/            # Imagens e recursos
│   ├── components/        # Componentes React
│   │   └── cadastro/      # Componente de cadastro
│   │       ├── cadastro.tsx
│   │       └── cadastro.css
│   ├── App.tsx            # Componente principal
│   ├── App.css            # Estilos globais do App
│   ├── index.css          # Estilos globais
│   └── main.tsx           # Ponto de entrada
├── index.html             # HTML principal
├── package.json           # Dependências e scripts
├── tsconfig.json          # Configuração TypeScript
├── vite.config.ts         # Configuração Vite
└── README.md              # Este arquivo
```

## 🔌 API

O frontend se comunica com o backend através da seguinte rota:

### Cadastro de Usuário

**Endpoint:** `POST http://localhost:3000/user/cadastro`

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "email": "usuario@exemplo.com",
  "nome": "João Silva",
  "senha": "senha123"
}
```

**Resposta de Sucesso:**
```json
{
  "email": "usuario@exemplo.com",
  ...
}
```

## 🎨 Características do Design

- **Gradiente Animado**: Background com gradiente roxo/azul/rosa em movimento
- **Glassmorphism**: Efeito de vidro fosco no card principal
- **Animações**: Entrada suave dos elementos e transições fluidas
- **Hover Effects**: Interações visuais ao passar o mouse
- **Responsividade**: Layout adaptável para mobile, tablet e desktop

## 🧪 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Cria uma build de produção |
| `npm run preview` | Visualiza a build de produção |
| `npm run lint` | Executa o linter no código |

## 📝 Formulário de Cadastro

O formulário inclui os seguintes campos:

- **Nome**: Campo de texto obrigatório
- **Email**: Campo de email com validação automática
- **Senha**: Campo de senha com mínimo de 6 caracteres

Todos os campos possuem validação client-side e feedback visual.

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um Fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abrir um Pull Request


## 👨‍💻 Autor : Ítalo Braz

Desenvolvido com ❤️ usando React
---

<div align="center">

**⭐ Se este projeto foi útil, considere dar uma estrela! ⭐**

</div>
