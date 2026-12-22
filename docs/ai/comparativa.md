# Comparativa de asistentes: ChatGPT y Claude

**Estado:** las respuestas de Claude están recogidas. Las de ChatGPT están pendientes.

## Cómo se hace la prueba

1. Abre un chat nuevo en cada asistente, para que no influya lo hablado antes.
2. Copia el mismo prompt en los dos, sin cambiar nada.
3. Anota el modelo, la fecha y el resultado, también si es malo.

## Prueba previa con ChatGPT

| Tarea | Prompt | Resultado observado |
|---|---|---|
| Revisar el CSS de TaskFlow | "Revisa que este CSS esté bien; lo copié y pegué literalmente." | Ayudó a revisar el CSS, pero dio instrucciones contradictorias. Hubo que comprobar los cambios en VS Code y en el navegador. |

## Prueba 1: explicar conceptos

**Prompt A:** "Explica qué es la delegación de eventos en JavaScript a alguien que está empezando. Usa como ejemplo una lista de tareas con un botón de eliminar. Máximo 120 palabras."

**Prompt B:** "Explica qué es localStorage, qué límites tiene y qué no se debe guardar en él. Máximo 120 palabras."

### Respuesta de Claude (Opus 5.6, 22/12/2026)

**A.** La delegación de eventos consiste en poner un solo `addEventListener` en el elemento padre, en vez de uno en cada hijo. Funciona porque los clics "suben" desde el elemento pulsado hasta sus padres. En una lista de tareas, el `<ul>` escucha los clics y `event.target` indica qué se ha pulsado. Si es un botón de eliminar, `closest(".task")` encuentra su tarea. La ventaja es que las tareas añadidas después funcionan sin registrar nada más.

**B.** `localStorage` guarda pares de clave y valor en el navegador, y los datos siguen ahí al cerrarlo. Solo admite texto, por eso los objetos se convierten con `JSON.stringify` y se recuperan con `JSON.parse`. Suele tener un límite de unos 5 MB por sitio, no se comparte entre navegadores y la persona puede borrarlo. No debe guardar contraseñas ni tokens, porque cualquier script de la página puede leerlo.

### Valoración

| Criterio (1 a 5) | ChatGPT | Claude |
|---|---|---|
| Es correcta | Pendiente | Pendiente |
| Se entiende | Pendiente | Pendiente |
| Respeta el límite de palabras | Pendiente | Pendiente |

## Prueba 2: detectar errores

**Prompt:** "Este código tiene fallos. Enuméralos indicando la función, qué ocurre y cómo se corrige. No menciones cuestiones de estilo." Debajo se pega [codigo-con-fallos.js](ejercicios/codigo-con-fallos.js).

Hay 6 fallos, explicados en [soluciones.md](ejercicios/soluciones.md).

| | ChatGPT | Claude |
|---|---|---|
| Modelo y fecha | Pendiente | Pendiente |
| Fallos encontrados (de 6) | Pendiente | Pendiente |
| Fallos inventados | Pendiente | Pendiente |

Claude también está pendiente aquí: este ejercicio lo escribió Claude, así que ya conocía los fallos. Hay que probarlo en un chat nuevo.

## Prueba 3: generar funciones

**Prompt:**

> Escribe dos funciones en JavaScript sin dependencias.
>
> 1. `truncateText(text, max)`: devuelve el texto sin cambios si mide como mucho `max` caracteres. Si es más largo, lo corta sin partir palabras y añade "…". El resultado, con "…" incluido, no puede pasar de `max`. Si la primera palabra no cabe, sí se puede partir.
> 2. `groupByPriority(tasks)`: recibe tareas con `priority` "high", "medium" o "low" y devuelve un objeto con esas tres claves y sus tareas en el orden original. Una prioridad desconocida cuenta como "medium".
>
> Termina con `module.exports = { truncateText, groupByPriority };`

Guarda la respuesta de ChatGPT en `ejercicios/respuestas/chatgpt.js` y compruébala:

```bash
node docs/ai/ejercicios/comprobar.js docs/ai/ejercicios/respuestas/chatgpt.js
```

| | ChatGPT | Claude (Opus 5.6) |
|---|---|---|
| Comprobaciones superadas (de 7) | Pendiente | 7 |

Claude también escribió las comprobaciones, así que su resultado tiene ventaja. Para una comparación justa, repite el prompt con Claude en un chat nuevo.

## Conclusiones

Pendiente. Preguntas para redactarlas:

- ¿Qué asistente encontró más fallos y cuál inventó alguno?
- ¿Qué código pasó las comprobaciones a la primera?
- ¿Cuál usarías para aprender y cuál para programar? ¿Por qué?
