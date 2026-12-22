# Experimento: resolver un problema con IA y sin IA

**Estado:** la solución con IA está hecha. La solución sin IA y los tiempos están pendientes.

## Problema

Algunas tareas dependen de otras: no se puede "enviar el informe" antes de "escribirlo". Escribe `orderByDependencies(tasks)`:

- Cada tarea tiene `id` y `dependsOn`, una lista con los `id` que deben ir antes.
- Devuelve una lista nueva con las dependencias siempre antes, sin tareas repetidas.
- Recorre las tareas en el orden recibido: cada una se añade justo después de las dependencias que falten.
- Ignora los `id` que no existen.
- Lanza un `Error` si hay un ciclo (A depende de B y B depende de A).

## Paso 1: sin IA

Hazlo primero, sin mirar `ejercicios/respuestas/claude.js`. Pon un límite de 45 minutos y guarda lo que tengas en `ejercicios/respuestas/sin-ia.js`, terminando con `module.exports = { orderByDependencies };`.

```bash
node docs/ai/ejercicios/comprobar.js docs/ai/ejercicios/respuestas/sin-ia.js
```

## Paso 2: con IA

Copia el enunciado de arriba en un asistente y comprueba la respuesta igual. La solución de Claude está en `ejercicios/respuestas/claude.js`: recorre cada tarea, visita antes sus dependencias y marca las que están "en visita" para detectar ciclos.

## Resultados

| | Sin IA | Con IA (Claude Opus 5.6) |
|---|---|---|
| Tiempo | Pendiente | No medido |
| Comprobaciones superadas (de 6) | Pendiente | 6 |
| ¿Puedes explicar cada línea? | Pendiente | Pendiente |

Claude escribió también las comprobaciones, así que su 6 de 6 no es una prueba independiente.

## Conclusión

Pendiente. ¿Qué parte costó más sin IA? ¿Entendiste la solución de la IA lo bastante como para cambiarla?
