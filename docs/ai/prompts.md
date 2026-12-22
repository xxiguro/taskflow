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

Estos prompts están preparados para TaskFlow. Los resultados están pendientes.

### Rol

> Actúa como revisor de accesibilidad web. Revisa este HTML pensando en una persona que usa solo teclado y lector de pantalla. Da como máximo 5 problemas, ordenados por gravedad, con la línea y la corrección. Si algo ya está bien, no lo menciones.

**Por qué:** el rol dice en qué fijarse. El límite y el orden evitan una lista interminable.

**Resultado:** pendiente.

### Sin ejemplos (zero-shot)

> Escribe un mensaje de commit para este cambio: ahora la búsqueda ignora las tildes.

**Resultado:** pendiente.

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

**Resultado:** pendiente. Compara si respeta el estilo mejor que sin ejemplos.

### Restricciones y pasos

> Quiero ordenar las tareas por prioridad. Antes de escribir código, dime qué archivos cambiarías y qué casos límite ves. Restricciones: sin dependencias, sin modificar la lista original y sin romper las tareas ya guardadas. Espera mi confirmación.

**Por qué:** revisar un plan es más rápido que revisar código equivocado.

**Resultado:** pendiente.

## Prompt usado con Claude

**Prompt:** se le pasó el enunciado de los cinco pasos y el enlace del repositorio.

**Resultado:** separó la lógica en `tasks.js`, añadió validaciones, JSDoc, pruebas, prioridades, búsqueda y edición, y preparó esta documentación.
