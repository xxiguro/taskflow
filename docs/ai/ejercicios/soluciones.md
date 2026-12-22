# Fallos de codigo-con-fallos.js

No pases este archivo a los asistentes. Los fallos se pueden ver con `node docs/ai/ejercicios/demostrar-fallos.js`.

| N.º | Función | Fallo | Corrección |
|---|---|---|---|
| 1 | `countPending` | Usa `=` (asignar) en vez de comparar. Siempre devuelve 0. | `!task.completed` |
| 2 | `countPending` | Esa asignación también desmarca todas las tareas completadas. | La misma |
| 3 | `removeCompleted` | Al borrar con `splice` dentro del bucle, se salta la tarea siguiente. | `return tasks.filter(task => !task.completed)` |
| 4 | `getProgress` | Con la lista vacía divide 0 entre 0 y devuelve `NaN`. | Devolver 0 si no hay tareas |
| 5 | `sortByDate` | La comparación devuelve `true` o `false`, y `sort` necesita un número. No ordena. | `a.createdAt - b.createdAt` |
| 6 | `sortByDate` | `sort` modifica la lista recibida. | `[...tasks].sort(...)` |
