// Funciones generadas por Claude en un chat nuevo el 22/12/2026 (prueba 3 de comparativa.md).

function truncateText(text, max) {
  if (text.length <= max) return text;
  if (max <= 0) return "";

  const limit = max - 1; // reserva un carácter para "…"

  // Incluye el carácter en la posición limit: si es un espacio,
  // la última palabra cabe entera.
  const lastSpace = text.slice(0, max).search(/\s\S*$/);
  const cut = lastSpace === -1 ? "" : text.slice(0, lastSpace).trimEnd();

  // Si no cabe ni la primera palabra, se parte.
  return (cut || text.slice(0, limit)) + "…";
}

function groupByPriority(tasks) {
  const groups = { high: [], medium: [], low: [] };

  for (const task of tasks) {
    const key = Object.hasOwn(groups, task.priority) ? task.priority : "medium";
    groups[key].push(task);
  }

  return groups;
}

module.exports = { truncateText, groupByPriority };
