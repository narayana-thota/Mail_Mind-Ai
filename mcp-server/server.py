from mcp.server import MCPServer

mcp = MCPServer("MailMind AI")

@mcp.tool()
def hello_mailmind(name: str) -> str:
    """Check that the MailMind MCP server is working."""
    return f"Hello {name}, MailMind MCP is working."

if __name__ == "__main__":
    mcp.run()