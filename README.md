# TaskFlow
Aplicación web sencilla para organizar tareas. Permite añadir tareas, marcarlas como completadas, editarlas, eliminarlas, buscarlas y filtrar la lista. Los datos se guardan en el almacenamiento local del navegador.
## Enlaces
- **Aplicación desplegada:** [Abrir TaskFlow](https://taskflow-xxiguro.vercel.app/)


- **Repositorio:** [github.com/xxiguro/taskflow](https://github.com/xxiguro/taskflow)
> Si el repositorio continúa privado, solo podrán verlo las personas con acceso concedido.
## Funcionalidades
- Añadir tareas con prioridad alta, media o baja.
- Poner una fecha límite opcional y ver qué tareas están vencidas.
- Editar el texto, la prioridad y la fecha de una tarea.
- Buscar tareas sin tener en cuenta tildes ni mayúsculas.
- Marcar tareas como completadas y desmarcarlas.
- Eliminar tareas.
- Filtrar por estado y por prioridad.
- Avisar si el texto está vacío, es demasiado largo o ya está pendiente.
- Consultar estadísticas de tareas totales, completadas, pendientes y porcentaje de progreso.
- Conservar las tareas al recargar la página mediante `localStorage`.
- Diseño adaptable a pantallas pequeñas.
## Tecnologías
- HTML5
- CSS3 (Flexbox, variables CSS y media query)
- JavaScript (DOM, eventos y `localStorage`)
## Ejecutar en local
1. Clona el repositorio:
   ```bash
   git clone https://github.com/xxiguro/taskflow.git
   ```
2. Abre la carpeta `taskflow`.
3. Abre `index.html` en un navegador.
No se necesita instalar dependencias ni ejecutar un servidor de desarrollo.
## Pruebas
Con Node.js 20 o posterior, desde la carpeta del proyecto:
```bash
node --test
```
## Estructura del proyecto
```text
taskflow/
├── index.html   # Estructura de la aplicación
├── style.css    # Estilos y adaptación responsive
├── script.js    # Interfaz, eventos y persistencia
├── tasks.js     # Lógica: validación, filtros y estadísticas
├── tests/       # Pruebas de tasks.js
├── docs/ai/     # Uso de IA en el proyecto
├── .cursor/     # Reglas y servidor MCP para Cursor
├── .vscode/     # Servidor MCP para VS Code
└── README.md    # Información del proyecto
```
## Uso
Escribe una tarea en el campo **Nueva tarea** y pulsa **Añadir**. Usa la casilla para cambiar su estado, los botones de filtro para mostrar las tareas deseadas y el botón de eliminar para borrarla. Las estadísticas se actualizan automáticamente.
## Autor
Stanley Mora Martiniello
