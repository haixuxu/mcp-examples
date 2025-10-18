# MCP Examples

This repository contains minimal Model Context Protocol (MCP) example implementations in five formats:

1. Command (stdio) - `command/`
2. HTTP (SSE) - `http_sse/`
3. NPM package (stdin/stdout) - `npm_package/`
4. Pip package (stdin/stdout) - `pip_package/`
5. Docker image (stdio + HTTP health) - `docker_example/`

Quick start

- Command (stdio)

```sh
# say hello
echo '{"tool":"hello","input":{"name":"Alice"}}' | node command/cli.js
```

- HTTP (SSE)

```sh
node http_sse/server.js
node http_sse/client.js hello '{"name":"Alice"}'
```

- NPM package

```sh
echo '{"tool":"echo","input":{"foo":"bar"}}' | node npm_package/cli.js
```

- Pip package

```sh
echo '{"tool":"hello","input":{"name":"Alice"}}' | python3 -m mcp_example
```

- Docker image

```sh
# build
docker build -t mcp-example-docker ./docker_example
# health server
docker run --rm -p 8080:8080 mcp-example-docker
# stdio use
echo '{"tool":"ping"}' | docker run --rm -i mcp-example-docker
```

CLI / Command-line usage notes:

- All stdio examples expect a single JSON object on stdin and will emit one JSON object to stdout.
- Be careful with shell quoting. Example patterns:

	- POSIX shell single-quote approach:
		```sh
		echo '{"tool":"hello","input":{"name":"Alice"}}' | node command/cli.js
		```
	- Using a helper Node client avoids manual JSON quoting for some demos (see `command/test-client.js` and `http_sse/client.js`).

If you'd like, I can also add small shell wrapper scripts (`bin/`), or make the examples accept NDJSON (newline-delimited JSON) for multi-request handling.

Notes

- These examples are intentionally minimal to show the different packaging and transport options for MCPs.
- The stdio-based examples expect a single JSON request on stdin and emit a single JSON response to stdout.
- The HTTP SSE example demonstrates streaming responses over an SSE connection.
