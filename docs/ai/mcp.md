# Servidores MCP

**Estado:** configuración escrita. Falta activarla en Cursor y hacer las consultas.

MCP (Model Context Protocol) es un protocolo para que un asistente use herramientas externas, como leer archivos o consultar GitHub.

## Sistema de archivos

La configuración está en `.cursor/mcp.json`. Usa el servidor `@modelcontextprotocol/server-filesystem` y solo le da acceso a la carpeta del proyecto. Puede leer y también escribir, así que revisa cada acción antes de aprobarla.

1. Instala [Node.js](https://nodejs.org) si no lo tienes.
2. Abre el proyecto en Cursor y reinícialo.
3. En los ajustes de Cursor, busca la sección de MCP y comprueba que `filesystem` está activo.

Si en Windows no arranca, cambia `"command"` por `"cmd"` y empieza `"args"` con `"/c", "npx"`.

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

La respuesta esperada sale de revisar el repositorio el 22/12/2026. Sirve para saber si el asistente acierta.

| Consulta | Respuesta esperada | Resultado |
|---|---|---|
| Usa el servidor filesystem. ¿Qué funciones y constantes de tasks.js no usa script.js directamente? | `normalizeText`, `createId` y `MAX_TEXT_LENGTH` | Pendiente |
| Usa el servidor filesystem. ¿Qué datos de una tarea se guardan y qué pasa si localStorage está dañado? | `id`, `text`, `completed`, `priority` y `createdAt`. Se descarta lo que no sea válido | Pendiente |
| Usa el servidor filesystem. ¿Qué funciones de tasks.js no tienen una prueba directa? | `normalizeText`, `createId` y `toPriority` | Pendiente |
| Usa el servidor github. ¿Qué pull requests se han fusionado en main? | Los números 1 a 4 | Pendiente |
| Usa el servidor github. ¿Qué rama tiene un commit que no estaba en main? | `feature/tailwind`, con la primera versión de `docs/ai` | Pendiente |
