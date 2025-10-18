# HTTP (SSE) MCP example

This example demonstrates a simple HTTP Server-Sent Events (SSE) based MCP.

Design:
- Client POSTs JSON to `/invoke` with { tool, input }.
- Server responds with an SSE stream and emits a single `mcp-response` event containing the result JSON.

Files:
- `server.js` - minimal HTTP server that serves the MCP.
- `client.js` - a tiny client that POSTs and prints the SSE `mcp-response` payload.

Run locally:

```sh
# Start server
node http_sse/server.js

# In another shell, call the server
node http_sse/client.js hello '{"name":"Alice"}'
```

The client will print the MCP response it received over SSE.

CLI usage (examples):

1) Start server:

```sh
node http_sse/server.js
```

2) Using the included Node client (recommended):

```sh
node http_sse/client.js hello '{"name":"Alice"}'
```

3) Using curl to POST and then reading SSE stream (example uses netcat for simplicity):

```sh
# Use curl to POST; server responds with SSE stream. To see raw SSE:
curl -s -X POST -H "Content-Type: application/json" -d '{"tool":"hello","input":{"name":"Alice"}}' http://localhost:8787/invoke | sed -n 'p'
```

Note: curl will print raw SSE framing. The included `client.js` parses SSE framing and prints the JSON payload.
