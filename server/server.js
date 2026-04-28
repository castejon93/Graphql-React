import {ApolloServer} from '@apollo/server';
import {startStandaloneServer} from '@apollo/server/standalone'

// In-memory data store — acts as our "database" for this demo.
// Data is reset every time the server restarts; use a real DB for persistence.
const users = [
    { id: "1", name: "John Doe" ,age: 30, isMarried: true },
    { id: "2", name: "Jane Smith" ,age: 25, isMarried: false },
    { id: "3", name: "Alice Johnson" ,age: 28, isMarried: false }
]

// typeDefs defines the GraphQL schema — the shape of queries, mutations, and types.
const typeDefs = `
    type Query {
        # Returns every user in the store
        getUsers: [User]
        # Returns a single user matching the given ID, or null if not found
        getUserById(id: ID!): User
    }

    type Mutation {
        # Creates a new user and returns it
        createUser(name: String!, age: Int!, isMarried: Boolean!): User  
    }

    # The User type mirrors the shape of objects in the users array
    type User {
        id: ID
        name: String
        age: Int
        isMarried: Boolean
    }
`

// resolvers implement the logic for each field defined in typeDefs.
// Each resolver receives (parent, args, context, info) — unused params are omitted.
const resolvers = {
    Query:{
        // Return the full users array
        getUsers: () => {
            return users;
        },
        // Find and return a single user by ID; returns undefined if not found
        getUserById: (parent, args) => {
            const id = args.id
            return users.find(user => user.id === id);;
        }
    },
    Mutation:{
        // Create a new user object, push it into the in-memory store, and return it.
        // The id is derived from the current array length to ensure uniqueness.
        createUser: (parent, args) => {
            const { name, age, isMarried } = args;
            const newUser = {
                id: (users.length + 1).toString(),
                name,
                age,
                isMarried
            };
            users.push(newUser);
            return newUser;
        }
    }
}

// Initialise the Apollo Server with our schema and resolvers
const server = new ApolloServer({typeDefs, resolvers});

// startStandaloneServer is a convenience wrapper that starts an HTTP server.
// It listens on port 4000 and exposes the GraphQL endpoint at that URL.
const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
})

console.log(`Server running at: ${url}`);

