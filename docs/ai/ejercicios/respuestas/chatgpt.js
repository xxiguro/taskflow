// Funciones generadas por ChatGPT el 22/12/2026 (prueba 3 de comparativa.md).

function truncateText(text, max) {
  if (text.length <= max) return text;
  if (max <= 0) return "";

  const limit = max - 1;
  const truncated = text.slice(0, limit);

  // Buscar el último espacio para no partir palabras.
  const lastSpace = truncated.lastIndexOf(" ");

  const result = lastSpace > 0
    ? truncated.slice(0, lastSpace)
    : truncated;

  return result + "…";
}

function groupByPriority(tasks) {
  const groups = {
    high: [],
    medium: [],
    low: []
  };

  tasks.forEach(task => {
    const priority = groups[task.priority]
      ? task.priority
      : "medium";

    groups[priority].push(task);
  });

  return groups;
}

module.exports = { truncateText, groupByPriority };
