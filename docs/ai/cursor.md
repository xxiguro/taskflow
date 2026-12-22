# Flujo de trabajo con Cursor

**Estado:** dos prácticas hechas con Cursor y dos con GitHub Copilot el 22/12/2026.

## Instalación

1. Descarga Cursor desde [cursor.com](https://cursor.com) e inicia sesión.
2. Abre la carpeta `taskflow` con **File > Open Folder**.
3. Las reglas de `.cursor/rules/taskflow.mdc` se aplican solas en este proyecto.

## Atajos

| Acción | Windows/Linux | Mac |
|---|---|---|
| Abrir el panel del chat (Agent) | Ctrl + I o Ctrl + L | Cmd + I o Cmd + L |
| Edición inline | Ctrl + K | Cmd + K |
| Preguntar desde la edición inline | Alt + Enter | Opt + Return |
| Cancelar la edición inline | Ctrl + Shift + Backspace | Cmd + Shift + Backspace |
| Menú de modos | Ctrl + . | Cmd + . |
| Cambiar de modo | Shift + Tab | Shift + Tab |
| Añadir un archivo como contexto | @ | @ |

Fuente: [documentación de Cursor](https://cursor.com/help/customization/keyboard-shortcuts). El enunciado habla de Composer; en la versión actual, los cambios en varios archivos se hacen desde el panel Agent.

## Práctica 1: chat contextual en Cursor

> @script.js @tasks.js Explica qué ocurre, función por función, desde que pulso "Añadir" hasta que la tarea aparece en la lista. No modifiques ningún archivo.

**Resultado:** correcto, con el modelo Grok 4.7. Explicó `validateTaskText`, `createTask`, `saveAndRender`, `render` y `createTaskElement` sin inventar ninguna función. También consultó `index.html` y vio que el atributo `required` actúa antes que el código.

**Imprecisión:** dijo que la casilla queda desmarcada en cada tarea visible. Solo es cierto para la tarea nueva.

## Práctica 2: corregir un fallo en Cursor

**Fallo:** si se editaba una tarea y se marcaba otra, se perdía el texto sin guardar.

> Al volver a pintar la lista se pierde el texto y la prioridad que se estaban editando sin guardar. Haz el cambio más pequeño que lo arregle, sin cambiar nada más.

**Resultado:** arreglado a la primera. `render` guarda el borrador antes de vaciar la lista y `createEditElement` lo recupera. Se comprobó en el navegador.

**Observaciones:**

- La petición se hizo con el código seleccionado, pero la resolvió el panel Agent. La edición inline se practicó después con Copilot (práctica 4).
- Cursor pidió permiso para abrir un servidor local que no se había pedido. Se rechazó, porque la prueba se podía hacer a mano.
- Dejó un archivo temporal, `taskflow-expr.js`, que hubo que borrar.
- Después de esta práctica se agotó el límite semanal del plan gratuito.

## Práctica 3: cambio en varios archivos con Copilot

Estaba prevista en Cursor, pero se hizo con Copilot en VS Code por el límite de uso.

> Añade una fecha límite opcional a las tareas. Se elige al crear y al editar, se muestra en la lista y las tareas pendientes con fecha pasada se marcan como vencidas. Las tareas ya guardadas no tienen fecha y deben seguir funcionando. Cambia index.html, style.css, script.js, tasks.js y las pruebas. Enséñame el plan antes de editar.

**Resultado:** funcionó a la primera. Presentó el plan en unos 15 segundos, esperó la confirmación y cambió 5 archivos (114 líneas añadidas y 8 eliminadas). Añadió 4 pruebas y pasan las 15.

**Observaciones:**

- No pudo ejecutar las pruebas porque Node.js no estaba instalado, y lo dijo claramente. Se ejecutaron después.
- Mostraba la fecha como `2026-12-21` en vez de `21/12/2026`. Se corrigió en la práctica 4.

## Práctica 4: edición inline con Copilot

En VS Code, la edición inline se abre con Ctrl + I sobre la línea seleccionada.

> Muestra la fecha como DD/MM/AAAA. task.dueDate es un texto AAAA-MM-DD: reordena el texto sin usar Date, para evitar errores de zona horaria.

**Resultado:** cambió una sola línea de `script.js` y la fecha se muestra como `21/12/2026`.

## Comparación entre Cursor y Copilot

| Criterio | Cursor | Copilot |
|---|---|---|
| Tarea | Corregir un fallo en un archivo | Añadir una función en 5 archivos |
| ¿Funcionó a la primera? | Sí | Sí |
| ¿Pasó `node --test`? | Sí, 11 de 11 | Sí, 15 de 15 |
| ¿Hizo algo que no se pidió? | Intentó abrir un servidor y dejó un archivo temporal | No |
| ¿Pidió permiso antes de ejecutar comandos? | Sí | Sí |
| Límite del plan gratuito | Agotado tras las primeras pruebas | No se alcanzó |

**Limitación:** las tareas fueron distintas, así que la tabla describe lo que ocurrió y no demuestra cuál es mejor.

## Mejora de productividad

- **Entender código:** una sola pregunta dio el recorrido completo por dos archivos.
- **Cambios en varios archivos:** Copilot adaptó interfaz, estilos, lógica y pruebas a la vez.
- **Lo que no ahorra:** leer los cambios, probarlos en el navegador y decidir qué permisos dar.

No se midió cuánto se habría tardado sin IA.
