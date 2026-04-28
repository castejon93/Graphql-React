# GraphQL-React

A full-stack demo application that connects a **React** front-end to a **GraphQL** back-end using **Apollo Client** and **Apollo Server**, backed by a **MongoDB** database via Mongoose.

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
- Persistent data storage in MongoDB (data survives server restarts)
- Automatic seeding of 3 initial users on first run

---

## Tech Stack

### Server
- [Apollo Server v5](https://www.apollographql.com/docs/apollo-server/) — GraphQL server
- [GraphQL](https://graphql.org/) — query language and runtime
- [Mongoose](https://mongoosejs.com/) — MongoDB ODM for schema validation and queries
- [dotenv](https://github.com/motdotla/dotenv) — environment variable management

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
  id: ID        # Maps to MongoDB's _id (ObjectId as string)
  name: String
  age: Int
  isMarried: Boolean
}
```

---

## Prerequisites

- Node.js 18+
- npm
- MongoDB installed and running locally **or** a [MongoDB Atlas](https://cloud.mongodb.com) account

### Verify MongoDB is running locally

```bash
# Check the service status
Get-Service -Name MongoDB

# Start it if stopped
net start MongoDB

# Confirm it is listening on port 27017
netstat -an | findstr 27017
```

---

## Environment Variables

Create a `.env` file inside the `server/` folder before starting the server:

```env
# Local MongoDB
MONGODB_URI=mongodb://127.0.0.1:27017/graphql-demo

# OR MongoDB Atlas
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/graphql-demo
```

> `.env` is listed in `.gitignore` and must never be committed to source control.

---

## Getting Started

### 1. Install server dependencies

```bash
cd server
npm install
```

### 2. Start the Server

```bash
node server.js
```

Expected output:
```
Connected to MongoDB
Seeded initial users     ← only printed on the very first run
Server running at: http://localhost:4000/
```

The GraphQL API and Apollo Sandbox will be available at `http://localhost:4000/`.

### 3. Start the Client

Open a new terminal:

```bash
cd client/test-graphql
npm install
npm run dev
```

The React app will be available at `http://localhost:5173/` (default Vite port).

---

## Viewing the Database

Use [MongoDB Compass](https://www.mongodb.com/products/compass) to inspect data visually:

1. Open Compass and connect with: `mongodb://127.0.0.1:27017`
2. Open the **`graphql-demo`** database → **`users`** collection
3. The collection is created automatically on first server start

---

## Project Structure

```
react-graphql/
├── server/
│   ├── .env               # MongoDB connection string (not committed)
│   ├── package.json
│   ├── server.js          # Apollo Server, schema, resolvers, DB connection, seeding
│   └── models/
│       └── User.js        # Mongoose schema and model for the users collection
└── client/
    └── test-graphql/
        ├── package.json
        └── src/
            ├── main.jsx   # Apollo Client setup, ApolloProvider
            └── App.jsx    # Queries, mutation, and UI components
```

---

## Notes

- MongoDB uses **ObjectIds** as document identifiers. The `id` field in GraphQL resolves from MongoDB's `_id` via a Mongoose virtual getter — no manual mapping is needed.
- The `getUserById` query in the client dynamically uses the `_id` of the first user returned by `getUsers`, so no hardcoded ID is ever sent to the server.
- The seed block in `server.js` only runs when the `users` collection is empty (i.e. on first start). Remove it once you have real data.
