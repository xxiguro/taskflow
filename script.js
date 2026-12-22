// Interfaz de TaskFlow: eventos, DOM y localStorage.
// Las reglas (validar, filtrar, calcular) están en tasks.js.

const STORAGE_KEY = "taskflow-tasks";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const prioritySelect = document.getElementById("task-priority");
const dueDateInput = document.getElementById("task-due-date");
const message = document.getElementById("form-message");
const list = document.getElementById("task-list");
const template = document.getElementById("task-template");
const stats = document.getElementById("stats");
const filters = document.getElementById("filters");
const searchInput = document.getElementById("search-input");
const priorityFilter = document.getElementById("priority-filter");
const emptyMessage = document.getElementById("empty-message");
const editTemplate = document.getElementById("edit-template");

let tasks = loadTasks();
let currentFilters = { status: "all", priority: "all", search: "" };
/** @type {string|null} Id de la tarea que se está editando. */
let editingId = null;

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

/** Pinta las tareas que cumplen los filtros activos. */
function render() {
  const currentEdit = list.querySelector(".edit-form");
  const draft = currentEdit && currentEdit.closest(".task").dataset.id === editingId
    ? {
        text: currentEdit.querySelector(".edit-input").value,
        priority: currentEdit.querySelector(".edit-priority").value,
        dueDate: currentEdit.querySelector(".edit-due-date").value,
      }
    : null;
  list.innerHTML = "";
  const visible = filterTasks(tasks, currentFilters);
  visible.forEach(task => {
    list.appendChild(task.id === editingId ? createEditElement(task, draft) : createTaskElement(task));
  });
  emptyMessage.hidden = visible.length > 0;
  emptyMessage.textContent = tasks.length === 0
    ? "Todavía no hay tareas. Añade la primera."
    : "Ninguna tarea coincide con los filtros.";
  filters.querySelectorAll("button[data-filter]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === currentFilters.status));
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
  const badge = li.querySelector(".task-priority");
  badge.textContent = PRIORITIES[task.priority];
  badge.dataset.priority = task.priority;
  const dueDate = li.querySelector(".task-due-date");
  dueDate.textContent = task.dueDate ? `Fecha límite: ${task.dueDate.split("-").reverse().join("/")}` : "";
  dueDate.hidden = task.dueDate === null;
  const overdue = li.querySelector(".overdue-badge");
  overdue.hidden = !isTaskOverdue(task);
  li.classList.toggle("overdue", isTaskOverdue(task));
  li.querySelector(".edit-btn").setAttribute("aria-label", `Editar: ${task.text}`);
  li.querySelector(".delete-btn").setAttribute("aria-label", `Eliminar: ${task.text}`);
  return li;
}

/**
 * Crea el formulario que sustituye a una tarea mientras se edita.
 * Si hay un borrador de esa misma tarea, conserva los campos sin guardar.
 * @param {Task} task
 * @param {{ text: string, priority: string, dueDate: string }|null} [draft]
 * @returns {HTMLElement}
 */
function createEditElement(task, draft) {
  const li = editTemplate.content.cloneNode(true).querySelector(".task");
  li.dataset.id = task.id;
  li.querySelector(".edit-input").value = draft ? draft.text : task.text;
  li.querySelector(".edit-priority").value = draft ? draft.priority : task.priority;
  li.querySelector(".edit-due-date").value = draft ? draft.dueDate : (task.dueDate || "");
  return li;
}

/**
 * Empieza a editar una tarea y pone el foco en su texto.
 * @param {string} id
 */
function startEditing(id) {
  editingId = id;
  render();
  const editInput = list.querySelector(".edit-input");
  editInput.focus();
  editInput.select();
}

/** Cierra la edición y devuelve el foco al botón de editar de esa tarea. */
function stopEditing() {
  const id = editingId;
  editingId = null;
  render();
  const li = [...list.children].find(item => item.dataset.id === id);
  if (li) li.querySelector(".edit-btn").focus();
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
  tasks.push(createTask(result.text, prioritySelect.value, dueDateInput.value));
  input.value = "";
  prioritySelect.value = "medium";
  dueDateInput.value = "";
  saveAndRender();
});

list.addEventListener("click", event => {
  const li = event.target.closest(".task");
  if (!li) return;
  if (event.target.classList.contains("delete-btn")) {
    tasks = tasks.filter(task => task.id !== li.dataset.id);
    saveAndRender();
  } else if (event.target.classList.contains("edit-btn")) {
    startEditing(li.dataset.id);
  } else if (event.target.classList.contains("cancel-btn")) {
    stopEditing();
  }
});

list.addEventListener("submit", event => {
  event.preventDefault();
  const task = tasks.find(item => item.id === editingId);
  if (!task) return;
  const editInput = event.target.querySelector(".edit-input");
  // Una tarea completada puede repetir texto: solo se comparan las pendientes.
  const result = validateTaskText(editInput.value, task.completed ? [] : tasks, task.id);
  event.target.querySelector(".edit-message").textContent = result.error;
  if (!result.valid) {
    editInput.focus();
    return;
  }
  task.text = result.text;
  task.priority = toPriority(event.target.querySelector(".edit-priority").value);
  task.dueDate = normalizeDueDate(event.target.querySelector(".edit-due-date").value);
  saveAndRender();
  stopEditing();
});

list.addEventListener("keydown", event => {
  if (event.key === "Escape" && editingId !== null) stopEditing();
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
  currentFilters.status = button.dataset.filter;
  render();
});

searchInput.addEventListener("input", () => {
  currentFilters.search = searchInput.value;
  render();
});

priorityFilter.addEventListener("change", () => {
  currentFilters.priority = priorityFilter.value;
  render();
});

render();
