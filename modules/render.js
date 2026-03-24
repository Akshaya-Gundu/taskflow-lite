export function renderTaskList(taskListElement, tasks) {
  taskListElement.innerHTML = '';

  if (tasks.length === 0) {
    taskListElement.innerHTML = "<li>No tasks yet</li>";
    return;
  }

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';
    li.dataset.id = task.id;

    li.innerHTML = `
      <input type="checkbox" ${task.completed ? 'checked' : ''}>
      ${task.text}
      <button class="delete-btn">Delete</button>
    `;

    taskListElement.appendChild(li);
  });
}