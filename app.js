const STORAGE_KEY = 'todo_app_data';

let todos = [];
let currentFilter = 'all';
let currentSort = 'priority';

const taskInput = document.getElementById('taskInput');
const prioritySelect = document.getElementById('prioritySelect');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const emptyState = document.getElementById('emptyState');
const taskCount = document.getElementById('taskCount');
const sortSelect = document.getElementById('sortSelect');
const allFilter = document.getElementById('allFilter');
const activeFilter = document.getElementById('activeFilter');
const completedFilter = document.getElementById('completedFilter');

function loadTodos() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      todos = JSON.parse(saved);
    } catch (e) {
      todos = [];
    }
  } else {
    todos = [
      { id: '1', title: '完成项目文档', priority: 'high', completed: false, createdAt: Date.now() - 3600000 },
      { id: '2', title: '回复邮件', priority: 'medium', completed: false, createdAt: Date.now() - 1800000 },
      { id: '3', title: '整理桌面', priority: 'low', completed: true, createdAt: Date.now() - 7200000 }
    ];
    saveTodos();
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function getPriorityLabel(priority) {
  const labels = {
    high: '高优先级',
    medium: '中优先级',
    low: '低优先级'
  };
  return labels[priority] || priority;
}

function formatTime(timestamp) {
  const now = Date.now();
  const diff = now - timestamp;
  
  if (diff < 60000) return '刚刚';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`;
  
  const date = new Date(timestamp);
  return `${date.getMonth() + 1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`;
}

function renderTodos() {
  let filteredTodos = [...todos];
  
  if (currentFilter === 'active') {
    filteredTodos = filteredTodos.filter(todo => !todo.completed);
  } else if (currentFilter === 'completed') {
    filteredTodos = filteredTodos.filter(todo => todo.completed);
  }

  filteredTodos = sortTodos(filteredTodos);

  todoList.innerHTML = '';

  if (filteredTodos.length === 0) {
    emptyState.style.display = 'block';
    todoList.style.display = 'none';
  } else {
    emptyState.style.display = 'none';
    todoList.style.display = 'flex';

    filteredTodos.forEach(todo => {
      const item = document.createElement('div');
      item.className = `todo-item ${todo.completed ? 'completed' : ''}`;
      item.dataset.id = todo.id;

      item.innerHTML = `
        <div class="checkbox ${todo.completed ? 'checked' : ''}" data-id="${todo.id}"></div>
        <div class="task-content">
          <p class="task-title">${escapeHtml(todo.title)}</p>
          <div class="task-meta">
            <span class="priority-badge ${todo.priority}">${getPriorityLabel(todo.priority)}</span>
            <span class="task-time">创建: ${formatTime(todo.createdAt)}</span>
            ${todo.completed ? `<span class="task-time completed-time">完成: ${formatTime(todo.updatedAt)}</span>` : ''}
          </div>
        </div>
        <button class="delete-btn" data-id="${todo.id}">×</button>
      `;

      todoList.appendChild(item);
    });
  }

  updateTaskCount();
}

function sortTodos(items) {
  const priorityOrder = { high: 0, medium: 1, low: 2 };

  return items.sort((a, b) => {
    if (currentSort === 'priority') {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    } else if (currentSort === 'time') {
      return b.createdAt - a.createdAt;
    } else if (currentSort === 'status') {
      return a.completed ? 1 : -1;
    }
    return 0;
  });
}

function updateTaskCount() {
  const activeCount = todos.filter(todo => !todo.completed).length;
  taskCount.textContent = activeCount;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function addTodo() {
  const title = taskInput.value.trim();
  const priority = prioritySelect.value;

  if (!title) {
    taskInput.focus();
    return;
  }

  const newTodo = {
    id: generateId(),
    title,
    priority,
    completed: false,
    createdAt: Date.now()
  };

  todos.unshift(newTodo);
  saveTodos();
  renderTodos();

  taskInput.value = '';
  taskInput.focus();
}

function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    todo.updatedAt = Date.now();
    saveTodos();
    renderTodos();
  }
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  saveTodos();
  renderTodos();
}

function setFilter(filter) {
  currentFilter = filter;
  
  allFilter.classList.remove('active');
  activeFilter.classList.remove('active');
  completedFilter.classList.remove('active');
  
  if (filter === 'all') {
    allFilter.classList.add('active');
  } else if (filter === 'active') {
    activeFilter.classList.add('active');
  } else if (filter === 'completed') {
    completedFilter.classList.add('active');
  }
  
  renderTodos();
}

function setSort(sort) {
  currentSort = sort;
  renderTodos();
}

addBtn.addEventListener('click', addTodo);

taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addTodo();
  }
});

todoList.addEventListener('click', (e) => {
  const target = e.target;
  
  if (target.classList.contains('checkbox')) {
    toggleTodo(target.dataset.id);
  } else if (target.classList.contains('delete-btn')) {
    deleteTodo(target.dataset.id);
  }
});

sortSelect.addEventListener('change', (e) => {
  setSort(e.target.value);
});

allFilter.addEventListener('click', () => setFilter('all'));
activeFilter.addEventListener('click', () => setFilter('active'));
completedFilter.addEventListener('click', () => setFilter('completed'));

document.addEventListener('DOMContentLoaded', () => {
  loadTodos();
  renderTodos();
});