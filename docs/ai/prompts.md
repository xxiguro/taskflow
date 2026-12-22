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

Todos se probaron el 22/12/2026.

### Pedir un plan antes de editar

> Añade una fecha límite opcional a las tareas. (...) Las tareas ya guardadas no tienen fecha y deben seguir funcionando. (...) Enséñame el plan antes de editar.

**Por qué:** revisar un plan es más rápido que revisar código equivocado.

**Resultado con Copilot:** mostró un plan de 5 puntos y esperó la confirmación. El código funcionó a la primera y las tareas antiguas siguieron funcionando.

### Limitar el cambio

> Al volver a pintar la lista se pierde el texto y la prioridad que se estaban editando sin guardar. Haz el cambio más pequeño que lo arregle, sin cambiar nada más.

**Por qué:** explica el fallo que se ve y evita que el asistente reescriba otras partes.

**Resultado con Cursor:** solo cambió dos funciones de `script.js` y arregló el fallo. Aun así, intentó abrir un servidor para probarlo.

### Rol

> Actúa como revisor de accesibilidad web. Lee index.html y script.js pensando en una persona que usa solo teclado y lector de pantalla. Da como máximo 5 problemas, ordenados por gravedad, con la línea y la corrección. Si algo ya está bien, no lo menciones. No modifiques ningún archivo.

**Por qué:** el rol dice en qué fijarse. El límite y el orden evitan una lista interminable.

**Resultado con ChatGPT:** no pudo hacer la revisión porque no tenía acceso a los archivos, y lo dijo. Un rol sin contexto no sirve.

**Resultado con Copilot:** dio 5 problemas en 33 segundos, ordenados y con sus líneas:

1. Se pierde el foco al completar una tarea.
2. Se pierde el foco al eliminar una tarea.
3. La casilla dice "Completar" aunque la tarea ya esté completada.
4. Al cerrar la edición, el foco se pierde si la tarea ya no cumple los filtros.
5. Las estadísticas pueden generar demasiados avisos en el lector de pantalla.

Quedan como mejoras futuras.

### Sin ejemplos y con ejemplos (few-shot)

Sin ejemplos:

> Escribe un mensaje de commit para este cambio: ahora la búsqueda ignora las tildes.

Con ejemplos:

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

| Prompt | Respuesta de ChatGPT |
|---|---|
| Sin ejemplos | `feat: hacer que la búsqueda ignore las tildes` |
| Con ejemplos | `Ignora tildes en la búsqueda` |

**Conclusión:** la primera respuesta es correcta, pero usa un formato que no tiene este repositorio. Con dos ejemplos copió el idioma, el verbo inicial y la longitud. Los dos mensajes se enviaron en el mismo chat, así que el primero pudo influir en el segundo.

## Prompt usado con Claude

**Prompt:** se le pasó el enunciado de los cinco pasos y el enlace del repositorio.

**Resultado:** separó la lógica en `tasks.js`, añadió validaciones, JSDoc, pruebas, prioridades, búsqueda y edición, y preparó esta documentación.
