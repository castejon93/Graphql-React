import mongoose from 'mongoose';

// Define the shape of a user document in MongoDB.
// Mongoose will validate data against this schema before saving.
const userSchema = new mongoose.Schema({

  // name: required string — the user's full name
  name: {
    type: String,
    required: true,
  },

  // age: required number — the user's age in years
  age: {
    type: Number,
    required: true,
  },

  // isMarried: required boolean — the user's marital status
  isMarried: {
    type: Boolean,
    required: true,
  },

}, {
  // Automatically adds createdAt and updatedAt timestamp fields
  timestamps: true,
});

// Export the model.
// Mongoose maps this to a MongoDB collection named "users" (lowercase + plural).
export default mongoose.model('User', userSchema);