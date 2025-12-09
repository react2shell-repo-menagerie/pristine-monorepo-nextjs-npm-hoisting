import { getGreeting } from '@workspace/shared'

export default function Home() {
  const greeting = getGreeting()

  return (
    <main style={{ padding: '2rem' }}>
      <h1>{greeting}</h1>
      <p>This is a test application for verifying monorepo hoisting issues.</p>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#f0f8ff', borderRadius: '4px' }}>
        <h2>Test Scenario:</h2>
        <p><strong>Pristine Configuration</strong></p>
        <ul>
          <li>Workspace package.json has fixed versions</li>
          <li>Root node_modules has properly hoisted fixed versions</li>
          <li>Everything aligned correctly</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h2>Test Commands:</h2>
        <ul>
          <li><code>npm test</code> - Check for vulnerabilities</li>
          <li><code>npm run fix</code> - Apply security patches</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h3>Key Test:</h3>
        <p>Verify detection correctly identifies pristine state.</p>
      </div>
    </main>
  )
}
