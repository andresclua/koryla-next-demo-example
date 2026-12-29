import VariantBadge from '../components/VariantBadge'

export const dynamic = 'force-dynamic'

export default function DemoEdgePage() {
  return (
    <main style={{ maxWidth: '720px', margin: '0 auto', padding: '80px 40px' }}>
      <VariantBadge label="control — /demo-edge" />

      <div style={{ display: 'inline-block', background: '#F5EDE0', color: '#3D49C4', fontSize: '11px', fontWeight: 700, padding: '5px 12px', borderRadius: 0, marginBottom: '24px', letterSpacing: '.5px', fontFamily: 'var(--font-mono), ui-monospace, monospace' }}>
        EDGE EXPERIMENT · TRANSPARENT URL REWRITE
      </div>

      <h1 style={{ fontSize: 'clamp(32px,5vw,48px)', fontWeight: 600, letterSpacing: '-1.5px', color: '#0F2235', marginBottom: '16px', lineHeight: 1.1 }}>
        You're on the control.
      </h1>
      <p style={{ fontSize: '17px', color: '#4A5868', lineHeight: 1.65, marginBottom: '40px' }}>
        You landed on <code style={{ background: '#F5EDE0', padding: '2px 6px', borderRadius: 0, fontSize: '14px' }}>/demo-edge</code>.
        The middleware checked your cookie and kept you on this page (50% probability).
        The URL in your browser never changed.
      </p>

      <div style={{ background: '#F5EDE0', border: '1px solid #C7C4BE', borderRadius: 0, padding: '28px', marginBottom: '32px' }}>
        <p style={{ fontSize: '11px', fontWeight: 700, color: '#3D49C4', textTransform: 'uppercase', letterSpacing: '.5px', fontFamily: 'var(--font-mono), ui-monospace, monospace', marginBottom: '16px' }}>What happened server-side</p>
        {[
          'Request arrived at the Next.js edge middleware',
          'Middleware checked your ky_ cookie — no assignment found',
          'Random 50/50 split → you got control',
          'Cookie set: ky_<experiment-id>=<variant-id>',
          'context.next() — this page was served as-is',
        ].map((step, i) => (
          <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', marginBottom: i < 4 ? '10px' : 0 }}>
            <span style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#E4E7FF', color: '#3D49C4', fontSize: '11px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '1px' }}>{i + 1}</span>
            <p style={{ fontSize: '14px', color: '#3A4959', lineHeight: 1.5, margin: 0 }}>{step}</p>
          </div>
        ))}
      </div>

      <a href="/thank-you" style={{ display: 'inline-block', background: '#7C89FF', color: '#0F2235', padding: '12px 28px', borderRadius: 0, fontWeight: 600, fontSize: '14px', textDecoration: 'none' }}>
        Trigger a conversion →
      </a>
      <p style={{ marginTop: '16px', fontSize: '12px', color: '#5F6B79' }}>
        Clear your cookies and reload to try getting variant B.
      </p>
    </main>
  )
}
