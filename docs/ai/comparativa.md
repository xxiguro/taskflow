# Comparativa de asistentes: ChatGPT y Claude

**Estado:** completada el 22/12/2026.

| | ChatGPT | Claude |
|---|---|---|
| Modelo | GPT-6 | Claude Opus 5.6 |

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

### Resultado

| Criterio | ChatGPT | Claude |
|---|---|---|
| Conceptos correctos | Sí | Sí |
| Palabras de la A, sin código | 91 | 71 |
| Palabras de la B, sin código | 100 | 106 |
| Comprensión de la A (1 a 5) | 4 | 5 |
| Comprensión de la B (1 a 5) | 4 | 5 |

**A. Delegación de eventos.** Los dos usaron una lista con botones de eliminar y explicaron que también funciona con las tareas añadidas después. Claude explicó además por qué funciona: el clic "burbujea" hacia los elementos padres. ChatGPT no lo mencionó.

**B. localStorage.** Los dos indicaron que solo guarda texto, que tiene unos 5 MB por origen y que no debe contener contraseñas ni tokens. Claude añadió una alternativa para las sesiones: cookies `HttpOnly`.

## Prueba 2: detectar errores

**Prompt:** "Este código tiene fallos. Enuméralos indicando la función, qué ocurre y cómo se corrige. No menciones cuestiones de estilo." Debajo se pega [codigo-con-fallos.js](ejercicios/codigo-con-fallos.js).

Hay 6 fallos, explicados en [soluciones.md](ejercicios/soluciones.md).

| | ChatGPT | Claude |
|---|---|---|
| Fallos encontrados (de 6) | 5 | 6 |
| Fallos inventados | 0 | 0 |
| Explicaciones incorrectas | 1 | 0 |

- ChatGPT no avisó de que `sortByDate` modifica la lista recibida, y su corrección sigue haciéndolo.
- ChatGPT dijo que `countPending` devuelve el total de tareas. En realidad devuelve 0, como muestra `demostrar-fallos.js`. Su corrección sí era buena.

## Prueba 3: generar funciones

**Prompt:**

> Escribe dos funciones en JavaScript sin dependencias.
>
> 1. `truncateText(text, max)`: devuelve el texto sin cambios si mide como mucho `max` caracteres. Si es más largo, lo corta sin partir palabras y añade "…". El resultado, con "…" incluido, no puede pasar de `max`. Si la primera palabra no cabe, sí se puede partir.
> 2. `groupByPriority(tasks)`: recibe tareas con `priority` "high", "medium" o "low" y devuelve un objeto con esas tres claves y sus tareas en el orden original. Una prioridad desconocida cuenta como "medium".
>
> Termina con `module.exports = { truncateText, groupByPriority };`

Las respuestas están en `ejercicios/respuestas/`. Para comprobarlas:

```bash
node docs/ai/ejercicios/comprobar.js docs/ai/ejercicios/respuestas/chatgpt.js
node docs/ai/ejercicios/comprobar.js docs/ai/ejercicios/respuestas/claude-chat-nuevo.js
```

| | ChatGPT | Claude |
|---|---|---|
| Comprobaciones superadas (de 7) | 7 | 7 |
| `truncateText("Comprar pan integral", 12)` | `Comprar…` | `Comprar pan…` |
| Prioridad desconocida `"constructor"` | Error | Cuenta como "medium" |

Las dos últimas filas son casos límite probados después. En el primero, ChatGPT recorta de más, porque `Comprar pan…` mide justo 12 caracteres.

El archivo `claude.js` es anterior y no cuenta en esta comparación, porque lo escribió el mismo Claude que preparó las comprobaciones.

## Conclusiones

- Los dos asistentes explicaron bien los conceptos y generaron código que superó las comprobaciones a la primera.
- En esta prueba, Claude fue más preciso al detectar errores y en los casos límite.
- Una corrección buena puede venir con una explicación equivocada, como pasó con `countPending`. Hay que comprobar las dos cosas.
- Superar las comprobaciones no garantiza que el código sea perfecto: los dos casos límite aparecieron después.

**Limitaciones:** es una sola prueba con cada asistente. El modelo GPT-6 se anotó a mano. En pruebas posteriores, ChatGPT se usaba sin iniciar sesión e indicaba "modelo básico", así que puede que la comparación no sea entre modelos del mismo nivel. Además, los ejercicios los preparó y corrigió Claude, lo que puede favorecerle.

**Opinión personal:** usaría Claude tanto para aprender como para programar, porque sus explicaciones me parecieron más interactivas y precisas.
