// Load environment variables from .env into process.env BEFORE anything else
import 'dotenv/config';

import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import mongoose from 'mongoose';

// Import the Mongoose model — this is your interface to the "users" collection
import User from './models/User.js';

// ---------------------------------------------------------------------------
// SCHEMA (typeDefs)
// ---------------------------------------------------------------------------
// The GraphQL schema is almost identical to before, with one important change:
// the `id` field now resolves from MongoDB's `_id` (Mongoose handles this
// automatically via a virtual field — see the resolver note below).
const typeDefs = `
  type Query {
    # Returns every user document in the "users" collection
    getUsers: [User]

    # Returns a single user matching the given MongoDB ObjectId, or null
    getUserById(id: ID!): User
  }

  type Mutation {
    # Inserts a new user document and returns it
    createUser(name: String!, age: Int!, isMarried: Boolean!): User
  }

  type User {
    # Mongoose exposes _id as a string via the virtual "id" field
    id: ID
    name: String
    age: Int
    isMarried: Boolean
  }
`;

// ---------------------------------------------------------------------------
// RESOLVERS
// ---------------------------------------------------------------------------
// All resolvers that touch MongoDB are now async functions because every
// Mongoose operation (find, save, etc.) is asynchronous (returns a Promise).
const resolvers = {
  Query: {
    // -----------------------------------------------------------------------
    // getUsers — fetch all users from MongoDB
    // -----------------------------------------------------------------------
    // User.find({}) is equivalent to SQL: SELECT * FROM users
    // It returns a Promise that resolves to an array of Mongoose documents.
    // We await it so Apollo gets the actual array, not the Promise object.
    getUsers: async () => {
      const users = await User.find({});
      return users;
    },

    // -----------------------------------------------------------------------
    // getUserById — fetch a single user by their MongoDB _id
    // -----------------------------------------------------------------------
    // User.findById(id) is a shortcut for User.findOne({ _id: id }).
    // It returns the matching document or null if no document has that _id.
    // Apollo will pass null straight through to the client — no error thrown.
    getUserById: async (parent, args) => {
      const user = await User.findById(args.id);
      return user; // null if not found
    },
  },

  Mutation: {
    // -----------------------------------------------------------------------
    // createUser — insert a new user document into MongoDB
    // -----------------------------------------------------------------------
    // Step 1: new User(args) creates a Mongoose document in memory.
    //         Mongoose validates the fields against the schema at this point.
    // Step 2: user.save() writes the document to MongoDB and returns the
    //         saved document (now with _id, createdAt, updatedAt populated).
    createUser: async (parent, args) => {
      const { name, age, isMarried } = args;

      // Create a new Mongoose document — not yet saved to the database
      const user = new User({ name, age, isMarried });

      // Persist the document; throws if validation fails or DB is unreachable
      await user.save();

      // Return the saved document so GraphQL can resolve its fields
      return user;
    },
  },
};

// ---------------------------------------------------------------------------
// DATABASE CONNECTION
// ---------------------------------------------------------------------------
// Connect to MongoDB before starting the HTTP server.
// This ensures the server never starts in a state where it cannot reach the DB.
// process.env.MONGODB_URI is read from your .env file via dotenv/config above.
await mongoose.connect(process.env.MONGODB_URI);
console.log('Connected to MongoDB');

// ---------------------------------------------------------------------------
// OPTIONAL — Seed initial data
// ---------------------------------------------------------------------------
// If the users collection is empty (first run), insert the three original
// users so the app has data to display immediately.
// Remove this block once you have real data in the database.
const count = await User.countDocuments();
if (count === 0) {
  await User.insertMany([
    { name: 'John Doe',      age: 30, isMarried: true  },
    { name: 'Jane Smith',    age: 25, isMarried: false },
    { name: 'Alice Johnson', age: 28, isMarried: false },
  ]);
  console.log('Seeded initial users');
}

// ---------------------------------------------------------------------------
// APOLLO SERVER
// ---------------------------------------------------------------------------
const server = new ApolloServer({ typeDefs, resolvers });

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`Server running at: ${url}`);