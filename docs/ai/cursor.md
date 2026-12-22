# Flujo de trabajo con Cursor

**Estado:** guía preparada. Las prácticas con Cursor están pendientes.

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

## Práctica 1: chat contextual

> @script.js @tasks.js Explica qué ocurre, función por función, desde que pulso "Añadir" hasta que la tarea aparece en la lista.

**Para comprobarlo:** debe mencionar `validateTaskText`, `createTask`, `saveAndRender`, `render` y `createTaskElement`.

**Resultado:** pendiente.

## Práctica 2: edición inline

Hay un fallo real sin corregir: si estás editando una tarea y marcas otra como completada, se pierde lo que habías escrito. Selecciona la función `createEditElement` de `script.js`, pulsa Ctrl + K y escribe:

> Al volver a pintar la lista se pierde el texto que se estaba editando. Explica la causa y propón el cambio más pequeño que lo arregle.

**Para comprobarlo:** edita una tarea, cambia el texto sin guardar y marca otra. El texto debe seguir ahí.

**Resultado:** pendiente.

## Práctica 3: cambio en varios archivos

Crea una rama con `git switch -c feature/fecha-limite` y pide en el panel Agent:

> Añade una fecha límite opcional a las tareas. Se elige al crear y al editar, se muestra en la lista y las tareas pendientes con fecha pasada se marcan como vencidas. Las tareas ya guardadas no tienen fecha y deben seguir funcionando. Cambia index.html, style.css, script.js, tasks.js y las pruebas. Enséñame el plan antes de editar.

**Para comprobarlo:** revisa los cambios de cada archivo antes de aceptarlos, ejecuta `node --test` y prueba la aplicación.

**Resultado:** pendiente.

## Mejora de productividad

| Práctica | Tiempo con Cursor | Tiempo estimado a mano | Qué hubo que corregir |
|---|---|---|---|
| 1 | Pendiente | Pendiente | Pendiente |
| 2 | Pendiente | Pendiente | Pendiente |
| 3 | Pendiente | Pendiente | Pendiente |

## Comparación con GitHub Copilot

1. En VS Code, pulsa el icono de Copilot y elige **Sign up for Copilot Free**. Necesitas una cuenta de GitHub.
2. Vuelve a la rama `feature/ia` y crea otra para Copilot.
3. Repite las prácticas 2 y 3 con los mismos prompts.

Copilot Free incluye una cantidad limitada de créditos y elige el modelo automáticamente ([planes de Copilot](https://docs.github.com/en/copilot/get-started/plans)).

| Criterio | Cursor | Copilot |
|---|---|---|
| ¿Funcionó a la primera? | Pendiente | Pendiente |
| ¿Pasó `node --test`? | Pendiente | Pendiente |
| ¿Cambió algo que no se pidió? | Pendiente | Pendiente |
| Facilidad de uso (1 a 5) | Pendiente | Pendiente |
