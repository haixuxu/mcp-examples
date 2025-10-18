# Docker MCP example

This example builds a tiny Docker image that can be used as an MCP runtime.

Behavior:
- If run with stdin piped, it will read a single JSON request {tool,input} and write a JSON response to stdout.
- If run interactively (no stdin), it will start an HTTP server with `/health`.

Build and run locally:

```sh
# build
docker build -t mcp-example-docker ./docker_example

# run health server
docker run --rm -p 8080:8080 mcp-example-docker
# visit http://localhost:8080/health

# run as a stdio tool
echo '{"tool":"ping"}' | docker run --rm -i mcp-example-docker
```

CLI usage details (docker):

1) Build image:

```sh
docker build -t mcp-example-docker ./docker_example
```

2) Run health endpoint (interactive mode):

```sh
docker run --rm -p 8080:8080 mcp-example-docker
# then GET http://localhost:8080/health
```

3) Use as a stdio tool via docker run (pipe request into container):

```sh
echo '{"tool":"ping"}' | docker run --rm -i mcp-example-docker
```

4) Example with docker-compose or automation: ensure to pass stdin via `-i` if piping.
