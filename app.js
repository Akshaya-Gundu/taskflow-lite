import { loadTasks, saveTasks } from './modules/storage.js';
import { renderTaskList } from './modules/render.js';
import { validateTaskInput } from './modules/validation.js';

let tasks = loadTasks();

function createTask(text) {
  return {
    id: Date.now(),
    text: text,
    completed: false
  };
}

// Initial render
renderTaskList(document.getElementById('task-list'), tasks);

// Add Task
document.getElementById('task-form').addEventListener('submit', e => {
  e.preventDefault();

  const input = document.getElementById('task-input');

  if (validateTaskInput(input.value)) {
    tasks.push(createTask(input.value));
    saveTasks(tasks);
    renderTaskList(document.getElementById('task-list'), tasks);
    input.value = '';
  }
});

// Delete & Toggle
document.getElementById('task-list').addEventListener('click', e => {
  const li = e.target.closest('li');
  if (!li) return;

  const id = Number(li.dataset.id);
  const index = tasks.findIndex(t => t.id === id);

  if (e.target.classList.contains('delete-btn')) {
    tasks.splice(index, 1);
    saveTasks(tasks);
    renderTaskList(document.getElementById('task-list'), tasks);
  }

  if (e.target.type === 'checkbox') {
    tasks[index].completed = e.target.checked;
    saveTasks(tasks);
  }
});