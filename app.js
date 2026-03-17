let todos = [];
let nextId = 1; 

function addTodo(text) {
  const newTodo = {
    id: nextId,
    text: text,
    completed: false
  };
  todos.push(newTodo);
  nextId++;
  renderTodos(); 
}

function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  renderTodos();
}

function toggleTodo(id) {
  todos = todos.map(todo => {
    if (todo.id === id) {
      return { ...todo, completed: !todo.completed };
    }
    return todo;
  });
  renderTodos();
}

function renderTodos() {
  const list = document.getElementById("todo-list");
  list.innerHTML = ""; 

  todos.forEach(todo => {
    const li = document.createElement("li");


    li.style.textDecoration = todo.completed ? "line-through" : "none";
    li.style.color = todo.completed ? "gray" : "black";

    li.innerHTML = `
      <input type="checkbox" ${todo.completed ? "checked" : ""}
             onchange="toggleTodo(${todo.id})">
      ${todo.text}
      <button onclick="deleteTodo(${todo.id})">ลบ</button>
    `;

    list.appendChild(li);
  });
}