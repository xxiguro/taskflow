// Funciones generadas por Claude Opus 5.6 el 22/12/2026.

function truncateText(text, max) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  // Si justo después del corte hay un espacio, la última palabra está entera.
  if (text[max - 1] === " ") return `${cut.trimEnd()}…`;
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

function groupByPriority(tasks) {
  const groups = { high: [], medium: [], low: [] };
  tasks.forEach(task => {
    const key = Object.hasOwn(groups, task.priority) ? task.priority : "medium";
    groups[key].push(task);
  });
  return groups;
}

// Problema complejo de experimentos.md. No lo leas antes de intentarlo sin IA.
function orderByDependencies(tasks) {
  const byId = new Map(tasks.map(task => [task.id, task]));
  const state = new Map();
  const result = [];

  function visit(task) {
    if (state.get(task.id) === "done") return;
    if (state.get(task.id) === "visiting") {
      throw new Error(`Dependencia circular en la tarea ${task.id}`);
    }
    state.set(task.id, "visiting");
    task.dependsOn.forEach(id => {
      if (byId.has(id)) visit(byId.get(id));
    });
    state.set(task.id, "done");
    result.push(task);
  }

  tasks.forEach(visit);
  return result;
}

module.exports = { truncateText, groupByPriority, orderByDependencies };
