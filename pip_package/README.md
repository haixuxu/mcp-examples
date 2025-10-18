# Pip Package MCP example

This directory contains a minimal Python package example that exposes an MCP-style CLI.

Usage (without installing):

```sh
# run with python
echo '{"tool":"hello","input":{"name":"Alice"}}' | python3 -m mcp_example

# or install locally
# python3 -m pip install --user .
# echo '{"tool":"add","input":{"numbers":[1,2,3]}}' | mcp-example-pip
```

Request/response are JSON on stdin/stdout, similar to the other examples.

CLI usage details:

1) Run module directly (no install):

```sh
echo '{"tool":"hello","input":{"name":"Alice"}}' | python3 -m mcp_example
```

2) Install locally with pip (optional):

```sh
cd pip_package
python3 -m pip install --user .
# If package defines console_scripts entry points you can call them directly.
```

3) Example error handling:

```sh
echo '{"bad json"}' | python3 -m mcp_example
# prints {"ok":false,...}
```
