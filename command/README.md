# Command (stdio) MCP example

This folder contains a minimal Model Context Protocol (MCP) example using stdin/stdout.

Protocol (demo): read a single JSON request from stdin and write a single JSON response to stdout.

Request shape:

{
  "tool": "hello",
  "input": { ... }
}

Response shape:

{ "ok": true, "result": ... } or { "ok": false, "error": "..." }

Available tools:

- `hello`: { name: string } -> { text: string }
- `sum`: { numbers: number[] } -> { sum: number }

Quick test (POSIX shell):

```sh
# Say hello
echo '{"tool":"hello","input":{"name":"Alice"}}' | node command/cli.js

# Sum numbers
echo '{"tool":"sum","input":{"numbers":[1,2,3,4]}}' | node command/cli.js
```

This is intentionally tiny and dependency-free so it can run anywhere with Node.js.

CLI usage examples (more explicit):

1) Pipe JSON request from shell (single-shot):

```sh
# Using POSIX shell. Make sure to escape quotes appropriately.
echo '{"tool":"hello","input":{"name":"Alice"}}' | node command/cli.js
```

2) Use the provided Node test client (handles JSON parsing for you):

```sh
node command/test-client.js hello '{"name":"Alice"}'
```

3) Example showing incorrect JSON will return an error object:

```sh
echo '{bad json}' | node command/cli.js
# => { "ok": false, "error": "..." }
```
