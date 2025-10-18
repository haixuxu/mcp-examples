#!/usr/bin/env python3
"""Minimal pip-installable MCP example CLI.

Reads JSON from stdin, expects {"tool": "name", "input": {...}}, writes JSON to stdout.
"""
import sys
import json

def hello(input):
    return {"text": f"Hello, {input.get('name', 'world')}!"}

def add(input):
    nums = input.get('numbers') or []
    return {"sum": sum(nums)}

TOOLS = {
    'hello': hello,
    'add': add,
}

def main():
    raw = sys.stdin.read()
    try:
        req = json.loads(raw or '{}')
        tool = req.get('tool')
        input = req.get('input', {})
        if tool not in TOOLS:
            raise ValueError(f'unknown tool: {tool}')
        result = TOOLS[tool](input)
        print(json.dumps({'ok': True, 'result': result}))
    except Exception as e:
        print(json.dumps({'ok': False, 'error': str(e)}))
        sys.exit(2)

if __name__ == '__main__':
    main()
