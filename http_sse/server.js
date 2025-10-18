#!/usr/bin/env node
// Minimal HTTP server that accepts POST /invoke with JSON { tool, input }
// and responds using Server-Sent Events (SSE) with a single event containing the JSON response.

const http = require('http');

const tools = {
  hello: (input) => ({ text: `Hello, ${input.name || 'world'}!` }),
  count: (input) => ({ count: (input.n || 5) }),
};

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/invoke') {
    let body = '';
    req.setEncoding('utf8');
    req.on('data', (c) => body += c);
    req.on('end', () => {
      try {
        const { tool, input } = JSON.parse(body || '{}');
        if (!tool || !tools[tool]) {
          res.writeHead(400, { 'Content-Type': 'text/plain' });
          return res.end('unknown tool');
        }

        // Start SSE response
        res.writeHead(200, {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          Connection: 'keep-alive',
        });

        const result = tools[tool](input || {});
        // Send a single SSE message
        res.write('event: mcp-response\n');
        res.write('data: ' + JSON.stringify({ ok: true, result }) + '\n\n');
        // Close after a short delay so clients can receive it
        setTimeout(() => res.end(), 50);
      } catch (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end(String(err));
      }
    });
    return;
  }

  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('SSE MCP Server - POST /invoke with JSON {tool,input}');
    return;
  }

  res.writeHead(404);
  res.end('not found');
});

const port = process.env.PORT || 8787;
server.listen(port, () => console.log(`http_sse server listening on http://localhost:${port}`));
