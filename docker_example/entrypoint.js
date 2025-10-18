#!/usr/bin/env node
// Dockerized MCP example: supports stdin/stdout invocation and an HTTP health endpoint.
const http = require('http');

const tools = {
  ping: () => ({ pong: true }),
  info: () => ({ pid: process.pid }),
};

function handleStdio() {
  let raw = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (c) => raw += c);
  process.stdin.on('end', () => {
    try {
      const { tool, input } = JSON.parse(raw || '{}');
      if (!tool || !tools[tool]) throw new Error('unknown tool');
      const result = tools[tool](input || {});
      process.stdout.write(JSON.stringify({ ok: true, result }) + '\n');
    } catch (err) {
      process.stdout.write(JSON.stringify({ ok: false, error: String(err) }) + '\n');
      process.exitCode = 2;
    }
  });
}

if (!process.stdin.isTTY) {
  handleStdio();
} else {
  // Start an HTTP health endpoint
  const server = http.createServer((req, res) => {
    if (req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true }));
      return;
    }
    res.writeHead(404);
    res.end('not found');
  });
  const port = process.env.PORT || 8080;
  server.listen(port, () => console.log(`Docker MCP health listening on :${port}`));
}
