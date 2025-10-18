#!/usr/bin/env node
// Simple self-contained stdio MCP example.
// Protocol (very small demo): program reads a single JSON object from stdin and
// writes a single JSON object to stdout and exits.
// Request shape: { "tool": "hello", "input": { ... } }
// Response shape: { "ok": true, "result": any } or { "ok": false, "error": "msg" }

const tools = {
  hello: {
    description: 'Say hello',
    run: ({ name }) => ({ text: `Hello, ${name}!` }),
  },
  sum: {
    description: 'Sum an array of numbers',
    run: ({ numbers }) => ({ sum: (numbers || []).reduce((a, b) => a + b, 0) }),
  },
};

function write(obj) {
  // Write a single JSON line to stdout and flush.
  process.stdout.write(JSON.stringify(obj) + '\n');
}

function helpAndExit() {
  console.log('Usage: echo \"{\\\"tool\\\":\\\"hello\\\",\\\"input\\\":{\\\"name\\\":\\\"Alice\\\"}}\" | node command/cli.js');
  console.log('\nAvailable tools:');
  for (const k of Object.keys(tools)) {
    console.log(` - ${k}: ${tools[k].description}`);
  }
  process.exit(1);
}

if (process.stdin.isTTY) {
  // No piped input — show help
  helpAndExit();
}

let raw = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => (raw += chunk));
process.stdin.on('end', () => {
  try {
    const req = JSON.parse(raw);
    if (!req || typeof req !== 'object') throw new Error('invalid request');
    const { tool, input } = req;
    if (!tool || typeof tool !== 'string') throw new Error('missing tool');
    const t = tools[tool];
    if (!t) throw new Error(`unknown tool: ${tool}`);
    const result = t.run(input || {});
    write({ ok: true, result });
  } catch (err) {
    write({ ok: false, error: String(err.message || err) });
    process.exitCode = 2;
  }
});
