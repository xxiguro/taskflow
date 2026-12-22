// Interfaz de TaskFlow: eventos, DOM y localStorage.
// Las reglas (validar, filtrar, calcular) están en tasks.js.

const STORAGE_KEY = "taskflow-tasks";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const message = document.getElementById("form-message");
const list = document.getElementById("task-list");
const template = document.getElementById("task-template");
const stats = document.getElementById("stats");
const filters = document.getElementById("filters");

let tasks = loadTasks();
let currentFilter = "all";

/**
 * Lee las tareas guardadas. Si el navegador bloquea localStorage, empieza vacía.
 * @returns {Task[]}
 */
function loadTasks() {
  try {
    return parseStoredTasks(localStorage.getItem(STORAGE_KEY));
  } catch {
    return [];
  }
}

/** Guarda las tareas y vuelve a pintar la lista. */
function saveAndRender() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    message.textContent = "No se han podido guardar los cambios en este navegador.";
  }
  render();
}

/** Pinta las tareas del filtro activo. */
function render() {
  list.innerHTML = "";
  filterTasks(tasks, currentFilter).forEach(task => list.appendChild(createTaskElement(task)));
  filters.querySelectorAll("button[data-filter]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === currentFilter));
  });
  renderStats();
}

/**
 * Crea el elemento de la lista que representa una tarea.
 * @param {Task} task
 * @returns {HTMLElement}
 */
function createTaskElement(task) {
  const li = template.content.cloneNode(true).querySelector(".task");
  const check = li.querySelector(".task-check");
  li.dataset.id = task.id;
  check.checked = task.completed;
  check.setAttribute("aria-label", `Completar: ${task.text}`);
  li.querySelector(".task-text").textContent = task.text;
  li.querySelector(".delete-btn").setAttribute("aria-label", `Eliminar: ${task.text}`);
  return li;
}

/** Pinta las estadísticas. */
function renderStats() {
  const { total, completed, pending, percent } = getStats(tasks);
  stats.innerHTML = `
    <h2>Estadísticas</h2>
    <p>Total: ${total}</p>
    <p>Completadas: ${completed}</p>
    <p>Pendientes: ${pending}</p>
    <p>Progreso: ${percent}%</p>
  `;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const result = validateTaskText(input.value, tasks);
  message.textContent = result.error;
  if (!result.valid) {
    input.focus();
    return;
  }
  tasks.push(createTask(result.text));
  input.value = "";
  saveAndRender();
});

list.addEventListener("click", event => {
  if (!event.target.classList.contains("delete-btn")) return;
  const li = event.target.closest(".task");
  tasks = tasks.filter(task => task.id !== li.dataset.id);
  saveAndRender();
});

list.addEventListener("change", event => {
  if (!event.target.classList.contains("task-check")) return;
  const li = event.target.closest(".task");
  const task = tasks.find(item => item.id === li.dataset.id);
  if (!task) return;
  task.completed = event.target.checked;
  saveAndRender();
});

filters.addEventListener("click", event => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  currentFilter = button.dataset.filter;
  render();
});

render();
