// Comprueba las funciones generadas por un asistente:
// node docs/ai/ejercicios/comprobar.js docs/ai/ejercicios/respuestas/claude.js
const path = require("node:path");
const assert = require("node:assert/strict");

if (!process.argv[2]) {
  console.error("Indica el archivo que quieres comprobar.");
  process.exit(1);
}
const answers = require(path.resolve(process.argv[2]));

const ids = tasks => tasks.map(task => task.id).join("");
const cases = {
  truncateText: {
    "no toca un texto corto": f => assert.equal(f("Comprar pan", 20), "Comprar pan"),
    "no toca un texto de longitud exacta": f => assert.equal(f("Comprar pan", 11), "Comprar pan"),
    "corta entre palabras": f => assert.equal(f("Comprar pan integral", 14), "Comprar pan…"),
    "corta una palabra más larga que el máximo": f => assert.equal(f("Supercalifragilístico", 6), "Super…")
  },
  groupByPriority: {
    "agrupa y mantiene el orden": f => {
      const g = f([{ id: "a", priority: "low" }, { id: "b", priority: "high" }, { id: "c", priority: "low" }]);
      assert.deepEqual([ids(g.high), ids(g.medium), ids(g.low)], ["b", "", "ac"]);
    },
    "prioridad desconocida cuenta como media": f => assert.equal(ids(f([{ id: "a" }]).medium), "a"),
    "lista vacía": f => assert.deepEqual({ ...f([]) }, { high: [], medium: [], low: [] })
  },
  orderByDependencies: {
    "pone antes las dependencias": f =>
      assert.equal(ids(f([{ id: "c", dependsOn: ["b"] }, { id: "b", dependsOn: ["a"] }, { id: "a", dependsOn: [] }])), "abc"),
    "mantiene el orden si no hay dependencias": f =>
      assert.equal(ids(f([{ id: "b", dependsOn: [] }, { id: "a", dependsOn: [] }])), "ba"),
    "una dependencia compartida sale una sola vez": f =>
      assert.equal(ids(f([{ id: "d", dependsOn: ["b", "c"] }, { id: "b", dependsOn: ["a"] }, { id: "c", dependsOn: ["a"] }, { id: "a", dependsOn: [] }])), "abcd"),
    "lanza un error si hay un ciclo": f =>
      assert.throws(() => f([{ id: "a", dependsOn: ["b"] }, { id: "b", dependsOn: ["a"] }]), Error),
    "ignora dependencias que no existen": f => assert.equal(ids(f([{ id: "a", dependsOn: ["x"] }])), "a"),
    "no modifica la lista recibida": f => {
      const tasks = [{ id: "b", dependsOn: ["a"] }, { id: "a", dependsOn: [] }];
      f(tasks);
      assert.equal(ids(tasks), "ba");
    }
  }
};

let passed = 0;
let total = 0;
for (const [name, checks] of Object.entries(cases)) {
  if (typeof answers[name] !== "function") {
    console.log(`${name}: no está en el archivo`);
    continue;
  }
  for (const [title, check] of Object.entries(checks)) {
    total++;
    try {
      check(answers[name]);
      passed++;
      console.log(`OK    ${name}: ${title}`);
    } catch (error) {
      console.log(`FALLA ${name}: ${title} (${error.message.split("\n")[0]})`);
    }
  }
}
console.log(`\n${passed} de ${total} comprobaciones superadas`);
