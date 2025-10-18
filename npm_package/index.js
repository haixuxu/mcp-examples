// Library API for the npm-packaged MCP example
const tools = {
  echo: (input) => ({ echo: input }),
  multiply: ({ a=1, b=1 }) => ({ result: a * b }),
};

function invoke(tool, input) {
  if (!tools[tool]) throw new Error('unknown tool: ' + tool);
  return tools[tool](input || {});
}

module.exports = { invoke };
