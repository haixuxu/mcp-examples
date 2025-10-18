# NPM Package MCP example

This example shows packaging an MCP as an npm module that provides both:

- a Node.js library API (`require('./index').invoke(tool, input)`)
- a CLI (`bin`) that reads a JSON request from stdin and writes a JSON response to stdout

Example request shape:

{ "tool": "echo", "input": { "foo": "bar" } }

Quick test:

```sh
# call the CLI directly
echo '{"tool":"echo","input":{"foo":"bar"}}' | node npm_package/cli.js

# or install locally and use the global bin (optional)
# cd npm_package && npm link
# echo '{"tool":"multiply","input":{"a":3,"b":4}}' | mcp-example-npm
```

CLI usage details:

1) Use without installing (node):

```sh
echo '{"tool":"echo","input":{"foo":"bar"}}' | node npm_package/cli.js
```

2) Install locally for a global `mcp-example-npm` command (npm must be available):

```sh
cd npm_package
npm link
# now you can run:
echo '{"tool":"multiply","input":{"a":3,"b":4}}' | mcp-example-npm
```

3) Programmatic usage in Node:

```js
const { invoke } = require('./npm_package');
console.log(invoke('multiply', { a: 3, b: 4 })); // => { result: 12 }
```
