# Servidores MCP

**Estado:** servidor `filesystem` activado en VS Code y tres consultas hechas con Copilot el 22/12/2026. No se probó en Cursor porque se había agotado su límite semanal.

MCP (Model Context Protocol) es un protocolo para que un asistente use herramientas externas, como leer archivos o consultar GitHub.

## Sistema de archivos

La configuración está en `.cursor/mcp.json`. Usa el servidor `@modelcontextprotocol/server-filesystem` y solo le da acceso a la carpeta del proyecto. Puede leer y también escribir, así que revisa cada acción antes de aprobarla.

1. Instala [Node.js](https://nodejs.org) si no lo tienes.
2. Abre el proyecto en Cursor y reinícialo.
3. En los ajustes de Cursor, busca la sección de MCP y comprueba que `filesystem` está activo.

Si en Windows no arranca, cambia `"command"` por `"cmd"` y empieza `"args"` con `"/c", "npx"`.

### En VS Code con Copilot

VS Code usa otro archivo, `.vscode/mcp.json`, con el mismo servidor:

1. Abre `.vscode/mcp.json` y pulsa **Start**, encima del nombre del servidor.
2. En el chat de Copilot, en modo Agent, haz las consultas de la tabla.

## GitHub (opcional)

Añade este servidor al archivo global `~/.cursor/mcp.json`, no al del proyecto:

```json
{
  "mcpServers": {
    "github": {
      "url": "https://api.githubcopilot.com/mcp/",
      "headers": { "Authorization": "Bearer ${env:GITHUB_PAT}" }
    }
  }
}
```

`GITHUB_PAT` es una variable de entorno con un token personal de GitHub. Dale solo permiso de lectura sobre este repositorio y nunca escribas el token en un archivo del proyecto. Fuente: [guía de GitHub para Cursor](https://github.com/github/github-mcp-server/blob/main/docs/installation-guides/install-cursor.md).

## Consultas

Prompt usado en Copilot, en modo Agent:

> Usa las herramientas del servidor MCP filesystem para leer los archivos. No modifiques nada. Responde: (...) Al final, di qué herramientas de MCP has usado.

| Consulta | Respuesta de Copilot | ¿Correcta? |
|---|---|---|
| ¿Qué funciones y constantes de tasks.js no usa script.js directamente? | `normalizeText`, `createId`, `localToday` y `MAX_TEXT_LENGTH` | Sí |
| ¿Qué datos de una tarea se guardan y qué pasa si localStorage está dañado? | `id`, `text`, `completed`, `priority`, `createdAt` y `dueDate`. Si los datos están dañados se empieza con una lista vacía, y los elementos no válidos se descartan | Sí |
| ¿Qué funciones de tasks.js no tienen una prueba directa? | `normalizeText`, `createId`, `toPriority` y `localToday` | Sí |

Las respuestas se compararon con el código. Copilot tardó 13 segundos y usó `read_text_file` para leer `tasks.js`, `script.js` y `tests/tasks.test.js`. Pidió permiso antes de leer cada archivo y no modificó ninguno.

El servidor de GitHub no se activó.
