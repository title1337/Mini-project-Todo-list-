let todos = [];
let nextId = 1;

function addTodo(text) {
  todos.push({ id: nextId, text: text, completed: false });
  nextId++;
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  renderTodos();
}

function toggleTodo(id) {
  todos = todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  renderTodos();
}

function renderTodos() {
  const list = document.getElementById("todo-list");
  list.innerHTML = "";
  todos.forEach(todo => {
    const li = document.createElement("li");
    li.innerHTML = `
       <input type="checkbox" ${todo.completed ? "checked" : ""} onchange="toggleTodo(${todo.id})">
      <span style="${todo.completed ? "text-decoration: line-through; opacity: 0.5;" : ""}">${todo.text}</span>
      <button onclick="deleteTodo(${todo.id})">ลบ</button>
    `;
    list.appendChild(li);
  });
}

function handleAdd() {
  const input = document.getElementById("input-text");
  const text = input.value.trim();
  if (text === "") return;
  addTodo(text);
  input.value = "";
}