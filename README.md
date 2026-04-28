# GraphQL-React

A full-stack demo application that connects a **React** front-end to a **GraphQL** back-end using **Apollo Client** and **Apollo Server**.

---

## Overview

The project is split into two independent packages:

| Package | Location | Purpose |
|---------|----------|---------|
| Server | `server/` | Apollo Server (GraphQL API) running on port 4000 |
| Client | `client/test-graphql/` | Vite + React app consuming the GraphQL API |

---

## Features

- Fetch all users (`getUsers` query)
- Fetch a single user by ID (`getUserById` query)
- Create a new user (`createUser` mutation)
- In-memory data store (data resets on server restart)

---

## Tech Stack

### Server
- [Apollo Server v5](https://www.apollographql.com/docs/apollo-server/) — GraphQL server
- [GraphQL](https://graphql.org/) — query language and runtime

### Client
- [React 19](https://react.dev/) — UI library
- [Apollo Client v4](https://www.apollographql.com/docs/react/) — GraphQL client with caching
- [Vite](https://vitejs.dev/) — development server and build tool

---

## GraphQL Schema

```graphql
type Query {
  getUsers: [User]
  getUserById(id: ID!): User
}

type Mutation {
  createUser(name: String!, age: Int!, isMarried: Boolean!): User
}

type User {
  id: ID
  name: String
  age: Int
  isMarried: Boolean
}
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### 1. Start the Server

```bash
cd server
npm install
node server.js
```

The GraphQL API will be available at `http://localhost:4000/`.

### 2. Start the Client

Open a new terminal:

```bash
cd client/test-graphql
npm install
npm run dev
```

The React app will be available at `http://localhost:5173/` (default Vite port).

---

## Project Structure

```
react-graphql/
├── server/
│   ├── package.json
│   └── server.js          # Apollo Server, schema, resolvers, in-memory data
└── client/
    └── test-graphql/
        ├── package.json
        └── src/
            ├── main.jsx   # Apollo Client setup, ApolloProvider
            └── App.jsx    # Queries, mutation, and UI components
```
