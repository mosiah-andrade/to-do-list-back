const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors()); 
app.use(express.json()); 

let todos = [
  { 
    id: 1, 
    title: "Tarefa de Exemplo", 
    description: "Essa tarefa vem do servidor.", 
    status: "opened" 
  }
];


app.get('/todos', (req, res) => {
  res.json(todos);
});

app.post('/todos', (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Título é obrigatório" });
  }

  const newTodo = {
    id: Date.now(), 
    title,
    description: description || "", 
    status: 'opened'
  };

  todos.push(newTodo);
  
  res.status(201).json(newTodo); 
});

app.put('/todos/:id', (req, res) => {
  const { id } = req.params;
  const { status, title, description } = req.body;

  const taskIndex = todos.findIndex(t => t.id == id);

  if (taskIndex > -1) {
    const currentTask = todos[taskIndex];
    
    todos[taskIndex] = {
      ...currentTask,
      status: status || currentTask.status,
      title: title || currentTask.title,
      description: description !== undefined ? description : currentTask.description
    };

    res.json(todos[taskIndex]);
  } else {
    res.status(404).json({ error: "Tarefa não encontrada" });
  }
});

app.delete('/todos/:id', (req, res) => {
  const { id } = req.params;
  
  const initialLength = todos.length;
  todos = todos.filter(t => t.id != id);

  if (todos.length < initialLength) {
    res.status(204).send(); 
  } else {
    res.status(404).json({ error: "Tarefa não encontrada" });
  }
});

app.listen(PORT, () => {
  console.log(`🔥 Servidor rodando na porta ${PORT}`);
  console.log(`🔗 URL Local: http://localhost:${PORT}`);
});