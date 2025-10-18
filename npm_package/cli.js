#!/usr/bin/env node
// Simple stdin/stdout CLI for the npm package example
const { invoke } = require('./index');

let raw = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (c) => raw += c);
process.stdin.on('end', () => {
  try {
    const req = JSON.parse(raw || '{}');
    const { tool, input } = req;
    const result = invoke(tool, input);
    process.stdout.write(JSON.stringify({ ok: true, result }) + '\n');
  } catch (err) {
    process.stdout.write(JSON.stringify({ ok: false, error: String(err) }) + '\n');
    process.exitCode = 2;
  }
});
