import Todo from '../models/Todo.js';

//get all todos
export const getTodos = async ( req, res ) => {
  try {
    const todos = await Todo.find();

    res.json(todos);

  } catch(err) {
    res.status(500).json({ error: err.message });
  }
};

// Create todo
export const createTodo = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const todo = new Todo({ title });
    const savedTodo = await todo.save();

    return res.status(201).json(savedTodo); 
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};


//update todo
export const updateTodo = async (req, res ) => {
  try {
    const updated = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if(!updated) return res.status(404).json({ error: 'Todo not found'});
    res.json(updated);
  } catch(err) {
    res.status(500).json({ error: err.message });
  }
};
// Delete todo
export const deleteTodo = async (req, res ) => {
  try {
    const deleted = await Todo.findByIdAndDelete(req.params.id);
    if(!deleted) return res.status(404).json({ error: 'Todo not found' });
    res.json({ message: 'Todo deleted successfuuly' });
  } catch(err) {
    res.status(500).json({ error: err.message });
  }
};
