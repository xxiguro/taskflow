# Reflexión final

## Beneficios

- **Encuentra casos que no se habían probado.** TaskFlow funcionaba en el uso normal, pero dejaba de responder si los datos de `localStorage` estaban dañados. También aceptaba tareas repetidas y textos de 5.000 caracteres.
- **Reduce el trabajo repetitivo.** El JSDoc, las pruebas y la adaptación de varios archivos a la vez son tareas en las que ayuda mucho. Copilot añadió la fecha límite en 5 archivos a la primera.
- **Ayuda a entender código.** Cursor explicó correctamente el recorrido de una tarea desde el botón "Añadir" hasta la lista.

## Riesgos

- **Copiar sin leer.** En `flujo-trabajo.md` se coló una frase del propio asistente ("Pega el texto del panel en el archivo..."). Nadie la vio hasta la revisión siguiente.
- **Instrucciones contradictorias.** Ocurrió al revisar el CSS y hubo que comprobar el resultado en el navegador.
- **Explicaciones equivocadas.** ChatGPT corrigió bien `countPending`, pero explicó mal qué devolvía. Una solución correcta no garantiza una explicación correcta.
- **Acciones no pedidas.** Cursor quiso abrir un servidor local y dejó un archivo temporal en el proyecto.
- **Dependencia del servicio.** El límite semanal de Cursor se agotó a mitad del trabajo y hubo que cambiar de herramienta.
- **Aprender menos.** En el experimento, la IA resolvió un problema que no se supo empezar sin ella ([experimentos.md](experimentos.md)).
- **Código que no se entiende.** La IA puede escribir en poco tiempo más código del que da tiempo a revisar. Si no se sabe explicar, tampoco se sabrá arreglar.
- **Privacidad y permisos.** Un servidor MCP puede leer y modificar archivos. Conviene darle solo la carpeta necesaria y no guardar tokens en el repositorio.
- **Pruebas que no son independientes.** Si la misma IA escribe el código y las pruebas, puede repetir el mismo error en los dos sitios.

## Reglas para seguir usándola

1. Leer todos los cambios antes de guardarlos.
2. Probar en el navegador y con `node --test`.
3. No entregar código que no se sepa explicar.
4. Leer cada permiso antes de aceptarlo.
5. Anotar solo resultados que se hayan visto.

## Cursor y Copilot

Los dos resolvieron su tarea a la primera. Copilot trabajó en más archivos, enseñó antes su plan y no hizo nada fuera de lo pedido. Cursor explicó bien el código, pero hubo que rechazar una acción y borrar un archivo sobrante. Como las tareas fueron distintas, no es una comparación definitiva. Los detalles están en [cursor.md](cursor.md).

## Qué ha quedado sin hacer

- La edición inline en Cursor. Se practicó en VS Code con Copilot.
- El servidor MCP en Cursor y el de GitHub. El de archivos sí se probó en VS Code.
- La solución sin IA del experimento.
- Las mejoras de accesibilidad que encontró Copilot.
