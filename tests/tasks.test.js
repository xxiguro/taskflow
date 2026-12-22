// Ejecutar desde la raíz del proyecto: node --test
const test = require("node:test");
const assert = require("node:assert/strict");
const {
  MAX_TEXT_LENGTH, validateTaskText, createTask, parseStoredTasks, filterTasks, getStats,
  normalizeDueDate, isTaskOverdue
} = require("../tasks.js");

const pan = { id: "1", text: "Comprar pan", completed: false, priority: "low", createdAt: 1 };
const informe = { id: "2", text: "Enviar informe", completed: true, priority: "high", createdAt: 2 };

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

test("parseStoredTasks da prioridad media a las tareas antiguas", () => {
  const { priority, ...antigua } = pan;
  assert.equal(parseStoredTasks(JSON.stringify([antigua]))[0].priority, "medium");
});

test("parseStoredTasks conserva compatibilidad con tareas sin fecha límite", () => {
  const [task] = parseStoredTasks(JSON.stringify([pan]));
  assert.equal(task.dueDate, null);
});

test("normalizeDueDate acepta fechas válidas y rechaza valores inválidos", () => {
  assert.equal(normalizeDueDate("2026-12-22"), "2026-12-22");
  assert.equal(normalizeDueDate(""), null);
  assert.equal(normalizeDueDate("2026-02-30"), null);
  assert.equal(normalizeDueDate("22-12-2026"), null);
});

test("createTask guarda una fecha límite opcional", () => {
  assert.equal(createTask("A", "medium", "2026-12-22").dueDate, "2026-12-22");
  assert.equal(createTask("A").dueDate, null);
});

test("isTaskOverdue marca solo pendientes con fechas pasadas", () => {
  assert.equal(isTaskOverdue({ ...pan, dueDate: "2026-12-21" }, "2026-12-22"), true);
  assert.equal(isTaskOverdue({ ...pan, dueDate: "2026-12-22" }, "2026-12-22"), false);
  assert.equal(isTaskOverdue({ ...pan, dueDate: "2026-12-23" }, "2026-12-22"), false);
  assert.equal(isTaskOverdue({ ...pan, completed: true, dueDate: "2026-12-21" }, "2026-12-22"), false);
  assert.equal(isTaskOverdue({ ...pan, dueDate: null }, "2026-12-22"), false);
});

test("filterTasks filtra por estado y prioridad", () => {
  const all = [pan, informe];
  assert.deepEqual(filterTasks(all), all);
  assert.deepEqual(filterTasks(all, { status: "pending" }), [pan]);
  assert.deepEqual(filterTasks(all, { status: "completed" }), [informe]);
  assert.deepEqual(filterTasks(all, { priority: "high" }), [informe]);
  assert.deepEqual(filterTasks(all, { status: "pending", priority: "high" }), []);
});

test("filterTasks busca sin tildes, mayúsculas ni orden", () => {
  const reunion = { ...pan, id: "3", text: "Preparar la Reunión del lunes" };
  const all = [pan, reunion];
  assert.deepEqual(filterTasks(all, { search: "LUNES reunion" }), [reunion]);
  assert.deepEqual(filterTasks(all, { search: "   " }), all);
  assert.deepEqual(filterTasks(all, { search: "dentista" }), []);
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
