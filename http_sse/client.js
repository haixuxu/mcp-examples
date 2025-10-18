#!/usr/bin/env node
// Simple client that POSTs to /invoke and listens for SSE messages.
const http = require('http');

const [,, tool='hello', inputJson='{}'] = process.argv;
const input = JSON.parse(inputJson);

const body = JSON.stringify({ tool, input });
const opts = {
  hostname: 'localhost',
  port: process.env.PORT || 8787,
  path: '/invoke',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(body),
  },
};

const req = http.request(opts, (res) => {
  if (res.statusCode !== 200) {
    console.error('bad status', res.statusCode);
    res.pipe(process.stderr);
    return;
  }

  res.setEncoding('utf8');
  let buffer = '';
  res.on('data', (chunk) => {
    buffer += chunk;
    let parts = buffer.split('\n\n');
    // process complete SSE events
    while (parts.length > 1) {
      const raw = parts.shift();
      buffer = parts.join('\n\n');
      const lines = raw.split('\n');
      const eventLine = lines.find(l => l.startsWith('event:'));
      const dataLine = lines.find(l => l.startsWith('data:'));
      if (dataLine) {
        const json = dataLine.slice(6);
        try {
          const payload = JSON.parse(json);
          console.log('MCP response:', payload);
        } catch (err) {
          console.error('invalid json', json);
        }
      }
    }
  });
});

req.on('error', (err) => console.error('request error', err));
req.write(body);
req.end();
