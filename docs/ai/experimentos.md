# Experimento: resolver un problema con IA y sin IA

**Estado:** solo está hecha la solución con IA. La solución sin IA no se ha realizado, así que todavía no hay comparación.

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
| Tiempo | Sin hacer | No medido |
| Comprobaciones superadas (de 6) | Sin hacer | 6 |

Claude escribió también las comprobaciones, así que su 6 de 6 no es una prueba independiente.

## Conclusión

No se puede concluir nada sobre trabajar con o sin IA hasta hacer la parte manual. Lo que sí se ha comprobado es que la solución de Claude cumple los 6 casos del enunciado.
