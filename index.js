const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Configurações Middleware
app.use(cors()); // Permite que o App (Frontend) acesse a API
app.use(express.json()); // Permite ler JSON no corpo das requisições

// --- BANCO DE DADOS (Simulado em Memória) ---
// Nota: Se reiniciar o servidor, os dados voltam ao estado inicial.
let todos = [
  { 
    id: 1, 
    title: "Tarefa de Exemplo", 
    description: "Essa tarefa vem do servidor.", 
    status: "opened" 
  }
];

// --- ROTAS DA API ---

// 1. LISTAR (GET)
app.get('/todos', (req, res) => {
  res.json(todos);
});

// 2. CRIAR (POST)
app.post('/todos', (req, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Título é obrigatório" });
  }

  const newTodo = {
    id: Date.now(), // Gera ID único
    title,
    description: description || "", // Se não vier descrição, fica vazio
    status: 'opened'
  };

  todos.push(newTodo);
  
  // Retorna a tarefa criada para o frontend adicionar na lista
  res.status(201).json(newTodo); 
});

// 3. ATUALIZAR (PUT) - Para mudar status ou editar texto
app.put('/todos/:id', (req, res) => {
  const { id } = req.params;
  const { status, title, description } = req.body;

  // Encontra a tarefa pelo ID
  const taskIndex = todos.findIndex(t => t.id == id);

  if (taskIndex > -1) {
    // Atualiza apenas os campos que foram enviados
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

// 4. DELETAR (DELETE)
app.delete('/todos/:id', (req, res) => {
  const { id } = req.params;
  
  // Filtra a lista removendo o item com o ID informado
  const initialLength = todos.length;
  todos = todos.filter(t => t.id != id);

  if (todos.length < initialLength) {
    res.status(204).send(); // 204 = No Content (Sucesso sem corpo)
  } else {
    res.status(404).json({ error: "Tarefa não encontrada" });
  }
});

// --- INICIAR SERVIDOR ---
app.listen(PORT, () => {
  console.log(`🔥 Servidor rodando na porta ${PORT}`);
  console.log(`🔗 URL Local: http://localhost:${PORT}`);
});