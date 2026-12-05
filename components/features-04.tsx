const responsibilities = [
  {
    group: 'Identity',
    items: [
      {
        title: 'Player identities',
        copy: 'Map an existing account to its own PlatformIdentity for entries, scores and standings.',
      },
      {
        title: 'Tenant API keys',
        copy: 'Keep your tenant key on your backend to authenticate server-to-server calls.',
      },
      {
        title: 'Acting for a player',
        copy: 'Your backend checks the user’s permission before sending their acting identity.',
      },
    ],
  },
  {
    group: 'Resilience',
    items: [
      {
        title: 'Signed webhooks',
        copy: 'Verify the timestamp and HMAC-SHA256 signature with the subscription signing secret.',
      },
      {
        title: 'Idempotency keys',
        copy: 'Reuse a stable key when retrying an operation that supports idempotency.',
      },
      {
        title: 'Delivery IDs',
        copy: 'Use the delivery identifier to recognise retries before processing an event again.',
      },
    ],
  },
  {
    group: 'Operations',
    items: [
      {
        title: 'Contest reminders',
        copy: 'Subscribe to reminders before a contest starts or a prediction deadline arrives.',
      },
      {
        title: 'Completion events',
        copy: 'Listen for contest.completed or game.completed to start your post-game workflow.',
      },
      {
        title: 'Reward recipients',
        copy: 'Read earned rewards from participation results to arrange fulfillment.',
      },
    ],
  },
]

export default function Features04() {
  return (
    <section className="frame section stack-section">
      <div className="stack-intro split">
        <header className="section-intro">
          <h2 className="section-title">How Qaragon fits your stack</h2>
          <p>
            Your app handles sign-in and reward delivery. Qaragon runs the contests and sends your backend
            the events it subscribes to.
          </p>
        </header>
        <figure
          className="integration-flow"
          aria-label="Your backend sends authenticated API calls to Qaragon. Qaragon returns signed webhook events to your backend."
        >
          <div aria-hidden="true">Your backend</div>
          <div className="flow-exchange" aria-hidden="true">
            <span>
              Tenant API calls <b>→</b>
            </span>
            <span>
              <b>←</b> Signed webhooks
            </span>
          </div>
          <div aria-hidden="true">Qaragon</div>
        </figure>
      </div>
      <div className="stack-groups">
        {responsibilities.map(({ group, items }) => (
          <section key={group}>
            <h3>{group}</h3>
            <dl>
              {items.map(({ title, copy }) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{copy}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </section>
  )
}
