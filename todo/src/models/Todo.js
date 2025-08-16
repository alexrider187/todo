import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true
    },

    completed: {
      type: Boolean,
      default: false
    }
  },

  {timestamps: true}
);

const Todo = new mongoose.model('Todo', todoSchema);

export default Todo;