const apiReference = 'https://api.qaragon.com/'
const apiContract = 'https://api.qaragon.com/openapi.json'
const mcpEndpoint = 'https://mcp.qaragon.com/mcp'

export default function DeveloperTools() {
  return (
    <section id="developers" className="frame section">
      <header className="section-intro">
        <div className="eyebrow">For tenant developers</div>
        <h2 className="section-title">Build your first word game</h2>
        <p>Use the API reference to plan the integration. Connect your assistant to Qaragon for operation details and Go or TypeScript SDK setup.</p>
      </header>
      <div className="split">
        <article className="panel">
          <p className="eyebrow">OpenAPI 3.0</p>
          <h3 className="h4 mb-3">Interactive API reference</h3>
          <p>Find the operation for listing playable word boards. Choose a Word Reveal board and use its ID to create a contest.</p>
          <div className="mt-5 flex flex-wrap gap-5">
            <a className="text-link" href={apiReference} target="_blank" rel="noopener noreferrer">Browse the API reference ↗</a>
            <a className="text-link" href={apiContract} target="_blank" rel="noopener noreferrer">OpenAPI JSON ↗</a>
          </div>
        </article>
        <article>
          <p className="eyebrow">Model Context Protocol</p>
          <h3 className="h4 mb-3">Qaragon MCP server</h3>
          <p>Try asking your assistant, “How do I list Word Reveal boards and create a contest with the Go SDK?”</p>
          <p className="mt-5 text-sm text-muted">Streamable HTTP endpoint</p>
          <code className="break-all font-semibold">{mcpEndpoint}</code>
          <p className="mt-2 text-sm text-muted">Use this URL in your MCP client’s server configuration.</p>
        </article>
      </div>
    </section>
  )
}
