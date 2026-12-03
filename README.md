# TaskFlow
Aplicación web sencilla para organizar tareas. Permite añadir tareas, marcarlas como completadas, eliminarlas y filtrar la lista. Los datos se guardan en el almacenamiento local del navegador.
## Enlaces
- **Aplicación desplegada:** [Abrir TaskFlow](https://taskflow-xxiguro-4cffppo1t-corner-studios1.vercel.app/)
- **Repositorio:** [github.com/xxiguro/taskflow](https://github.com/xxiguro/taskflow)
> Si el repositorio continúa privado, solo podrán verlo las personas con acceso concedido.
## Funcionalidades
- Añadir tareas.
- Marcar tareas como completadas y desmarcarlas.
- Eliminar tareas.
- Filtrar entre todas, pendientes y completadas.
- Consultar estadísticas de tareas totales, completadas, pendientes y porcentaje de progreso.
- Conservar las tareas al recargar la página mediante `localStorage`.
- Diseño adaptable a pantallas pequeñas.
## Tecnologías
- HTML5
- CSS3 (Grid, variables CSS y media query)
- JavaScript (DOM, eventos y `localStorage`)
## Ejecutar en local
1. Clona el repositorio:
   ```bash
   git clone https://github.com/xxiguro/taskflow.git
   ```
2. Abre la carpeta `taskflow`.
3. Abre `index.html` en un navegador.
No se necesita instalar dependencias ni ejecutar un servidor de desarrollo.
## Estructura del proyecto
```text
taskflow/
├── index.html   # Estructura de la aplicación
├── style.css    # Estilos y adaptación responsive
├── script.js    # Funcionalidad, filtros y persistencia
└── README.md    # Información del proyecto
```
## Uso
Escribe una tarea en el campo **Nueva tarea** y pulsa **Añadir**. Usa la casilla para cambiar su estado, los botones de filtro para mostrar las tareas deseadas y el botón de eliminar para borrarla. Las estadísticas se actualizan automáticamente.
## Autor
Stanley Mora Martiniello
