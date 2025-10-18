// A tiny helper to call the stdio MCP server programmatically from Node.
// Usage: node command/test-client.js hello '{"name":"Alice"}'

const { spawn } = require('child_process');

const [,, tool, inputJson] = process.argv;
if (!tool) {
  console.error('usage: node command/test-client.js <tool> <inputJson>');
  process.exit(2);
}

const input = inputJson ? JSON.parse(inputJson) : {};
const child = spawn('node', ['command/cli.js'], { stdio: ['pipe', 'pipe', 'inherit'] });
child.stdin.write(JSON.stringify({ tool, input }));
child.stdin.end();

let out = '';
child.stdout.on('data', (c) => out += c.toString());
child.on('close', (code) => {
  try {
    console.log('exit', code);
    console.log('response:', JSON.parse(out));
  } catch (err) {
    console.error('invalid response:', out);
  }
});
