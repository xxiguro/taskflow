/**
 * Lógica de TaskFlow que no depende del navegador (ni DOM ni localStorage).
 * Al estar separada de script.js se puede probar con Node: node --test
 */

/**
 * @typedef {Object} Task
 * @property {string} id Identificador único.
 * @property {string} text Texto de la tarea.
 * @property {boolean} completed Si está completada.
 * @property {number} createdAt Fecha de creación, en milisegundos.
 */

/**
 * @typedef {Object} ValidationResult
 * @property {boolean} valid Si el texto se puede guardar.
 * @property {string} text Texto limpio, sin espacios sobrantes.
 * @property {string} error Mensaje para la persona, o "" si es válido.
 */

/** Longitud máxima del texto de una tarea. */
const MAX_TEXT_LENGTH = 120;

/**
 * Prepara un texto para compararlo: sin tildes, en minúsculas y sin
 * espacios sobrantes.
 * @param {string} text
 * @returns {string}
 * @example normalizeText("  Reunión   HOY ") // "reunion hoy"
 */
function normalizeText(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Crea un identificador único. crypto.randomUUID solo existe en páginas
 * seguras (https o localhost), así que hay una alternativa.
 * @returns {string}
 */
function createId() {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

/**
 * Valida el texto de una tarea nueva o editada. No puede estar vacío, ni
 * pasar del máximo, ni repetir una tarea que siga pendiente.
 * @param {string} rawText Texto tal como se ha escrito.
 * @param {Task[]} tasks Tareas actuales.
 * @param {string|null} [ignoredId] Tarea que se edita, para no compararla consigo misma.
 * @returns {ValidationResult}
 */
function validateTaskText(rawText, tasks, ignoredId = null) {
  const text = rawText.replace(/\s+/g, " ").trim();
  if (text === "") {
    return { valid: false, text, error: "Escribe un texto para la tarea." };
  }
  if (text.length > MAX_TEXT_LENGTH) {
    return {
      valid: false,
      text,
      error: `El texto tiene ${text.length} caracteres y el máximo es ${MAX_TEXT_LENGTH}.`
    };
  }
  const key = normalizeText(text);
  const repeated = tasks.some(
    task => task.id !== ignoredId && !task.completed && normalizeText(task.text) === key
  );
  if (repeated) {
    return { valid: false, text, error: "Ya tienes una tarea pendiente con ese texto." };
  }
  return { valid: true, text, error: "" };
}

/**
 * Crea una tarea a partir de un texto ya validado.
 * @param {string} text
 * @returns {Task}
 */
function createTask(text) {
  return { id: createId(), text, completed: false, createdAt: Date.now() };
}

/**
 * Convierte el contenido de localStorage en una lista de tareas segura.
 * Descarta lo que no sea una tarea en vez de lanzar un error.
 * @param {string|null} json
 * @returns {Task[]}
 */
function parseStoredTasks(json) {
  let data;
  try {
    data = JSON.parse(json);
  } catch {
    return [];
  }
  if (!Array.isArray(data)) return [];
  return data
    .filter(item => item && typeof item.text === "string" && item.text.trim() !== "")
    .map(item => ({
      id: typeof item.id === "string" && item.id ? item.id : createId(),
      text: item.text,
      completed: item.completed === true,
      createdAt: Number.isFinite(item.createdAt) ? item.createdAt : Date.now()
    }));
}

/**
 * Filtra las tareas por estado.
 * @param {Task[]} tasks
 * @param {"all"|"pending"|"completed"} status
 * @returns {Task[]}
 */
function filterTasks(tasks, status) {
  return tasks.filter(task => {
    if (status === "pending") return !task.completed;
    if (status === "completed") return task.completed;
    return true;
  });
}

/**
 * Calcula las estadísticas de la lista.
 * @param {Task[]} tasks
 * @returns {{total: number, completed: number, pending: number, percent: number}}
 */
function getStats(tasks) {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { total, completed, pending: total - completed, percent };
}

// En el navegador las funciones quedan disponibles para script.js.
// En Node se exportan para poder probarlas.
if (typeof module !== "undefined") {
  module.exports = {
    MAX_TEXT_LENGTH, normalizeText, validateTaskText, createTask,
    parseStoredTasks, filterTasks, getStats
  };
}
