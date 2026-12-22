// Ejecutar desde la raíz del proyecto: node --test
const test = require("node:test");
const assert = require("node:assert/strict");
const {
  MAX_TEXT_LENGTH, validateTaskText, createTask, parseStoredTasks, filterTasks, getStats
} = require("../tasks.js");

const pan = { id: "1", text: "Comprar pan", completed: false, createdAt: 1 };
const informe = { id: "2", text: "Enviar informe", completed: true, createdAt: 2 };

test("validateTaskText limpia los espacios", () => {
  assert.equal(validateTaskText("  Leer   un libro ", []).text, "Leer un libro");
});

test("validateTaskText rechaza textos vacíos y demasiado largos", () => {
  assert.equal(validateTaskText("   ", []).valid, false);
  assert.equal(validateTaskText("a".repeat(MAX_TEXT_LENGTH), []).valid, true);
  assert.equal(validateTaskText("a".repeat(MAX_TEXT_LENGTH + 1), []).valid, false);
});

test("validateTaskText rechaza duplicados solo entre las pendientes", () => {
  assert.equal(validateTaskText("COMPRAR pan", [pan]).valid, false);
  assert.equal(validateTaskText("Enviar informe", [informe]).valid, true);
});

test("validateTaskText permite guardar una tarea sin cambiarla", () => {
  assert.equal(validateTaskText("Comprar pan", [pan], "1").valid, true);
});

test("parseStoredTasks soporta datos dañados", () => {
  for (const json of [null, "", "{roto", "{\"a\":1}", "[null]", "[{\"text\":3}]"]) {
    assert.deepEqual(parseStoredTasks(json), []);
  }
});

test("parseStoredTasks conserva las tareas válidas", () => {
  const [task] = parseStoredTasks(JSON.stringify([null, pan]));
  assert.equal(task.id, "1");
  assert.equal(task.text, "Comprar pan");
});

test("filterTasks filtra por estado", () => {
  const all = [pan, informe];
  assert.deepEqual(filterTasks(all, "all"), all);
  assert.deepEqual(filterTasks(all, "pending"), [pan]);
  assert.deepEqual(filterTasks(all, "completed"), [informe]);
});

test("getStats calcula el progreso, también con la lista vacía", () => {
  assert.deepEqual(getStats([]), { total: 0, completed: 0, pending: 0, percent: 0 });
  assert.equal(getStats([pan, informe]).percent, 50);
});

test("createTask crea tareas pendientes con id distinto", () => {
  const a = createTask("A");
  assert.equal(a.completed, false);
  assert.notEqual(a.id, createTask("A").id);
});
