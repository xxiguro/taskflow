# Reflexión final

**Estado:** borrador basado en hechos del repositorio. Falta añadir la experiencia propia con Cursor y Copilot.

## Beneficios

- **Encuentra casos que no se habían probado.** TaskFlow funcionaba en el uso normal, pero dejaba de responder si los datos de `localStorage` estaban dañados. También aceptaba tareas repetidas y textos de 5.000 caracteres.
- **Reduce el trabajo repetitivo.** El JSDoc, las pruebas y la adaptación de varios archivos a la vez son tareas en las que ayuda mucho.

## Riesgos

- **Copiar sin leer.** En `flujo-trabajo.md` se coló una frase del propio asistente ("Pega el texto del panel en el archivo..."). Nadie la vio hasta la revisión siguiente.
- **Instrucciones contradictorias.** Ocurrió al revisar el CSS y hubo que comprobar el resultado en el navegador.
- **Código que no se entiende.** La IA puede escribir en poco tiempo más código del que da tiempo a revisar. Si no se sabe explicar, tampoco se sabrá arreglar.
- **Privacidad y permisos.** Un servidor MCP puede leer y modificar archivos. Conviene darle solo la carpeta necesaria y no guardar tokens en el repositorio.
- **Pruebas que no son independientes.** Si la misma IA escribe el código y las pruebas, puede repetir el mismo error en los dos sitios.

## Reglas para seguir usándola

1. Leer todos los cambios antes de guardarlos.
2. Probar en el navegador y con `node --test`.
3. No entregar código que no se sepa explicar.
4. Anotar solo resultados que se hayan visto.

## Cursor y Copilot

Pendiente. ¿Cuál entendió mejor el proyecto? ¿Cuál cambió cosas que no se pedían? ¿Con cuál seguirías y por qué?
