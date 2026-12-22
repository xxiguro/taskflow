# Experimento: resolver un problema con IA y sin IA

**Estado:** la solución con IA está hecha. Sin IA no se llegó a escribir una solución.

## Problema

Algunas tareas dependen de otras: no se puede "enviar el informe" antes de "escribirlo". Escribe `orderByDependencies(tasks)`:

- Cada tarea tiene `id` y `dependsOn`, una lista con los `id` que deben ir antes.
- Devuelve una lista nueva con las dependencias siempre antes, sin tareas repetidas.
- Recorre las tareas en el orden recibido: cada una se añade justo después de las dependencias que falten.
- Ignora los `id` que no existen.
- Lanza un `Error` si hay un ciclo (A depende de B y B depende de A).

## Paso 1: sin IA

Se preparó el archivo con la función vacía, pero no se supo por dónde empezar y, con la entrega encima, no se escribió código. Para intentarlo más adelante, guarda la solución en `ejercicios/respuestas/sin-ia.js`, terminando con `module.exports = { orderByDependencies };`, y compruébala:

```bash
node docs/ai/ejercicios/comprobar.js docs/ai/ejercicios/respuestas/sin-ia.js
```

## Paso 2: con IA

Copia el enunciado de arriba en un asistente y comprueba la respuesta igual. La solución de Claude está en `ejercicios/respuestas/claude.js`: recorre cada tarea, visita antes sus dependencias y marca las que están "en visita" para detectar ciclos.

## Resultados

| | Sin IA | Con IA (Claude Opus 5.6) |
|---|---|---|
| Tiempo | Unos minutos, sin escribir código | No medido |
| Comprobaciones superadas (de 6) | Ninguna: no hay solución | 6 |

Claude escribió también las comprobaciones, así que su 6 de 6 no es una prueba independiente.

## Conclusión

La IA resolvió un problema que no se sabía empezar a mano. Eso es una ventaja y también un riesgo: se puede entregar código que funciona sin haber aprendido a hacerlo. No es una comparación de tiempos, porque la parte manual no se completó.

La parte más difícil sin IA fue el primer paso: convertir el enunciado en un plan.
