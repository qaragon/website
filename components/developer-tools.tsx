const apiReference = 'https://api.qaragon.com/'
const apiContract = 'https://api.qaragon.com/openapi.json'
const mcpEndpoint = 'https://mcp.qaragon.com/mcp'

export default function DeveloperTools() {
  return (
    <section id="developers" className="developer-band" aria-labelledby="developers-title">
      <div className="frame section split">
        <div>
          <p className="eyebrow">For tenant developers</p>
          <h2 className="section-title" id="developers-title">
            Build your first word game
          </h2>
          <p>
            Find a playable Word Reveal board in the API reference. Use its ID to create a contest with the
            Go or TypeScript SDK.
          </p>
          <div className="developer-links">
            <a className="text-link" href={apiReference} target="_blank" rel="noopener noreferrer">
              API reference ↗
            </a>
            <a className="text-link" href={apiContract} target="_blank" rel="noopener noreferrer">
              OpenAPI 3.0 JSON ↗
            </a>
          </div>
        </div>
        <figure className="mcp-console">
          <figcaption>Qaragon MCP server</figcaption>
          <div className="mcp-connection">
            <span>Streamable HTTP endpoint</span>
            <code>{mcpEndpoint}</code>
          </div>
          <p>Connect your assistant to this URL, then ask:</p>
          <blockquote>“How do I list Word Reveal boards and create a contest with the Go SDK?”</blockquote>
        </figure>
      </div>
    </section>
  )
}
