// Muestra cada fallo de codigo-con-fallos.js:
// node docs/ai/ejercicios/demostrar-fallos.js
const f = require("./codigo-con-fallos.js");
const make = (...states) => states.map((completed, i) => ({ id: i, completed }));

const a = make(true, false, false);
console.log("countPending: esperado 2, obtenido", f.countPending(a));
console.log("  y además cambia los datos: completadas después =", a.filter(t => t.completed).length, "(había 1)");
console.log("removeCompleted: esperado 1 tarea, obtenido", f.removeCompleted(make(true, true, false)).length);
console.log("getProgress([]): esperado 0, obtenido", f.getProgress([]));
const dates = [3, 1, 2].map(createdAt => ({ createdAt }));
const sorted = f.sortByDate(dates);
console.log("sortByDate: esperado 1,2,3, obtenido", sorted.map(t => t.createdAt).join(","));
console.log("  y además devuelve el mismo array:", sorted === dates);
