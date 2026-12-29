import VariantBadge from '../components/VariantBadge'

export const dynamic = 'force-dynamic'

interface Props {
  searchParams: Promise<{ utm_koryla?: string }>
}

export default async function DemoCombinedBPage({ searchParams }: Props) {
  const params = await searchParams
  const sdkVariation = params.utm_koryla === 'variation-1'

  const featureCards = [
    ['🚀', 'Edge-first', 'Middleware runs before any React renders.'],
    ['🔬', 'SDK layer', 'Component-level control with zero extra requests.'],
    ['📈', 'Both tracked', 'Each layer records its own impressions independently.'],
  ]

  return (
    <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '80px 40px' }}>
      <VariantBadge label="b — /demo-combined" />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'inline-block', background: '#F5EDE0', color: '#3D49C4', fontSize: '11px', fontWeight: 700, padding: '5px 12px', borderRadius: 0, marginBottom: '24px', letterSpacing: '.5px', fontFamily: 'var(--font-mono), ui-monospace, monospace' }}>
            COMBINED EXPERIMENT · EDGE + SDK
          </div>

          <h1 style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 600, letterSpacing: '-1.5px', color: '#0F2235', marginBottom: '16px', lineHeight: 1.1 }}>
            Koryla on Next.js —<br />two layers of control.
          </h1>

          <p style={{ fontSize: '16px', color: '#4A5868', lineHeight: 1.65, marginBottom: '28px' }}>
            Edge assigned you variant B (two-column layout).
            The SDK still controls the button style independently.
          </p>

          <div style={{ background: '#F5EDE0', border: '1px solid #C7C4BE', borderRadius: 0, padding: '22px 24px', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <p style={{ fontSize: '18px', fontWeight: 600, color: '#0F2235', letterSpacing: '-0.5px', margin: 0 }}>
              {sdkVariation ? 'Stop guessing. Start winning.' : 'The fastest way to A/B test.'}
            </p>
            <p style={{ fontSize: '13px', color: '#4A5868', margin: 0, marginBottom: '6px' }}>
              {sdkVariation ? 'Run your first experiment in minutes, not weeks.' : 'No flicker. No latency. Just results.'}
            </p>
            {sdkVariation ? (
              <a href="/thank-you" style={{ display: 'inline-block', background: '#7C89FF', color: '#0F2235', padding: '12px 28px', borderRadius: 0, fontWeight: 700, fontSize: '14px', textDecoration: 'none', alignSelf: 'flex-start' }}>
                Make it happen →
              </a>
            ) : (
              <a href="/thank-you" style={{ display: 'inline-block', background: 'transparent', color: '#3D49C4', padding: '12px 28px', borderRadius: 0, fontWeight: 700, fontSize: '14px', textDecoration: 'none', border: '2px solid #7C89FF', alignSelf: 'flex-start' }}>
                Get started →
              </a>
            )}
            <p style={{ fontSize: '12px', color: '#5F6B79', margin: 0 }}>SDK: {sdkVariation ? 'variation-1' : 'control'}</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {featureCards.map(([icon, title, desc]) => (
            <div key={title as string} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', background: '#F5EDE0', border: '1px solid #C7C4BE', borderRadius: 0, padding: '16px 20px' }}>
              <span style={{ fontSize: '22px' }}>{icon}</span>
              <div>
                <p style={{ fontSize: '14px', fontWeight: 700, color: '#0F2235', margin: 0 }}>{title}</p>
                <p style={{ fontSize: '13px', color: '#4A5868', marginTop: '2px', marginBottom: 0 }}>{desc}</p>
              </div>
            </div>
          ))}

          <div style={{ background: '#EDE4D5', border: '1px solid #C7C4BE', borderRadius: 0, padding: '16px 20px' }}>
            <p style={{ fontSize: '12px', fontWeight: 700, color: '#5F6B79', textTransform: 'uppercase', letterSpacing: '.5px', fontFamily: 'var(--font-mono), ui-monospace, monospace', marginBottom: '8px' }}>Try combinations</p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <a href="/demo-combined" style={{ fontSize: '12px', color: '#0F2235', background: '#FBF7EF', border: '1px solid #C7C4BE', padding: '5px 12px', borderRadius: 0, textDecoration: 'none' }}>Control layout</a>
              <a href="/demo-combined-b?utm_koryla=variation-1" style={{ fontSize: '12px', color: '#0F2235', background: '#7C89FF', padding: '5px 12px', borderRadius: 0, textDecoration: 'none' }}>B layout + SDK B</a>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
