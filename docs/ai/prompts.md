# Prompts usados en TaskFlow

## Revisión de CSS

**Prompt:** “Revisa que este CSS esté bien; lo copié y pegué literalmente.”

**Objetivo:** comprobar que el archivo estuviera completo y que no faltaran llaves de cierre.

**Resultado:** la revisión confirmó la estructura y señaló la importancia de comprobar el archivo completo antes de continuar.

## Ayuda para depurar

**Prompt:** “No entiendo cómo abrir la aplicación local para comprobar los cambios.”

**Objetivo:** abrir la versión guardada en el ordenador, no confundirla con la versión publicada en Vercel.

**Resultado:** seguí instrucciones para abrir `index.html` en el navegador y verificar la página localmente.

## Reflexión

Los prompts más útiles fueron los que describían un problema concreto y pedían revisar el estado actual. También aprendí que debo comprobar cada resultado antes de seguir con el siguiente paso.

## Técnicas de prompting

Los dos primeros se usaron en el proyecto. Los demás están preparados, pero no se han ejecutado.

### Pedir un plan antes de editar

> Añade una fecha límite opcional a las tareas. (...) Las tareas ya guardadas no tienen fecha y deben seguir funcionando. (...) Enséñame el plan antes de editar.

**Por qué:** revisar un plan es más rápido que revisar código equivocado.

**Resultado con Copilot:** mostró un plan de 5 puntos y esperó la confirmación. El código funcionó a la primera y las tareas antiguas siguieron funcionando.

### Limitar el cambio

> Al volver a pintar la lista se pierde el texto y la prioridad que se estaban editando sin guardar. Haz el cambio más pequeño que lo arregle, sin cambiar nada más.

**Por qué:** explica el fallo que se ve y evita que el asistente reescriba otras partes.

**Resultado con Cursor:** solo cambió dos funciones de `script.js` y arregló el fallo. Aun así, intentó abrir un servidor para probarlo.

### Rol

> Actúa como revisor de accesibilidad web. Revisa este HTML pensando en una persona que usa solo teclado y lector de pantalla. Da como máximo 5 problemas, ordenados por gravedad, con la línea y la corrección. Si algo ya está bien, no lo menciones.

**Por qué:** el rol dice en qué fijarse. El límite y el orden evitan una lista interminable.

**Resultado:** sin ejecutar.

### Sin ejemplos (zero-shot)

> Escribe un mensaje de commit para este cambio: ahora la búsqueda ignora las tildes.

**Resultado:** sin ejecutar.

### Con ejemplos (few-shot)

> Escribe mensajes de commit siguiendo estos ejemplos.
>
> Cambio: se corrigió el enlace de Vercel que no funcionaba en el README.
> Commit: Corrige enlace de Vercel en README
>
> Cambio: se pasaron los estilos de Grid a Flexbox.
> Commit: Actualiza estilos con Flexbox
>
> Cambio: ahora la búsqueda ignora las tildes.
> Commit:

**Por qué:** los ejemplos salen del historial real del repositorio y enseñan el idioma, el verbo inicial y la longitud sin explicarlos.

**Resultado:** sin ejecutar.

## Prompt usado con Claude

**Prompt:** se le pasó el enunciado de los cinco pasos y el enlace del repositorio.

**Resultado:** separó la lógica en `tasks.js`, añadió validaciones, JSDoc, pruebas, prioridades, búsqueda y edición, y preparó esta documentación.
