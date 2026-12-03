const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const template = document.getElementById("task-template");
const stats = document.getElementById("stats");
const filters = document.getElementById("filters");

let tasks = JSON.parse(localStorage.getItem("taskflow-tasks")) || [];
let currentFilter = "all";

function saveAndRender() {
  localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
  render();
}

function render() {
  list.innerHTML = "";

  const filtered = tasks.filter(task => {
    if (currentFilter === "pending") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  filtered.forEach(task => {
    const clone = template.content.cloneNode(true);
    const li = clone.querySelector(".task");
    li.dataset.id = task.id;
    clone.querySelector(".task-check").checked = task.completed;
    clone.querySelector(".task-text").textContent = task.text;
    list.appendChild(clone);
  });

  renderStats();
}

function renderStats() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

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
  const text = input.value.trim();
  if (text === "") return;

  tasks.push({ id: crypto.randomUUID(), text, completed: false, createdAt: Date.now() });
  input.value = "";
  saveAndRender();
});

list.addEventListener("click", event => {
  if (!event.target.classList.contains("delete-btn")) return;
  const li = event.target.closest(".task");
  tasks = tasks.filter(t => t.id !== li.dataset.id);
  saveAndRender();
});

list.addEventListener("change", event => {
  if (!event.target.classList.contains("task-check")) return;
  const li = event.target.closest(".task");
  const task = tasks.find(t => t.id === li.dataset.id);
  task.completed = event.target.checked;
  saveAndRender();
});

filters.addEventListener("click", event => {
  const btn = event.target.closest("button[data-filter]");
  if (!btn) return;
  currentFilter = btn.dataset.filter;
  render();
});

render();
