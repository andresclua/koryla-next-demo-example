import VariantBadge from '../components/VariantBadge'

export const dynamic = 'force-dynamic'

export default function HeroPage() {
  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '80px 40px', textAlign: 'center' }}>
      <VariantBadge label="control — /hero" />

      <div style={{ display: 'inline-block', background: '#E4E7FF', color: '#3D49C4', fontSize: '13px', fontWeight: 600, padding: '6px 14px', borderRadius: 0, marginBottom: '24px', letterSpacing: '.3px', fontFamily: 'var(--font-mono), ui-monospace, monospace' }}>
        SERVER-SIDE A/B TESTING · NEXT.JS
      </div>

      <h1 style={{ fontSize: 'clamp(40px,6vw,72px)', fontWeight: 600, lineHeight: 1.1, letterSpacing: '-2px', marginBottom: '24px', color: '#0F2235' }}>
        Ship faster<br />with data
      </h1>

      <p style={{ fontSize: '18px', color: '#4A5868', maxWidth: '520px', margin: '0 auto 40px', lineHeight: 1.6 }}>
        Stop debating in meetings. Run a test, get an answer in days — not quarters.
        Koryla assigns variants server-side before HTML is sent to the browser.
      </p>

      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <a href="/thank-you" style={{ background: '#7C89FF', color: '#0F2235', padding: '14px 32px', borderRadius: 0, fontWeight: 600, fontSize: '15px', textDecoration: 'none' }}>Get started</a>
        <a href="https://koryla.com/pricing" style={{ background: '#0F2235', color: '#F5EDE0', padding: '14px 32px', borderRadius: 0, fontWeight: 600, fontSize: '15px', textDecoration: 'none' }}>See pricing</a>
      </div>

      <p style={{ fontSize: '13px', color: '#5F6B79', marginTop: '16px' }}>No contracts · Cancel anytime</p>

      <div style={{ marginTop: '64px', background: '#F5EDE0', border: '1px solid #C7C4BE', borderRadius: 0, padding: '32px', textAlign: 'left' }}>
        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
          {[['12,400', 'Tests run'], ['23%', 'Avg. uplift'], ['4.2 days', 'To significance']].map(([val, label]) => (
            <div key={label} style={{ flex: 1, background: '#FBF7EF', border: '1px solid #C7C4BE', borderRadius: 0, padding: '20px' }}>
              <p style={{ fontSize: '28px', fontWeight: 700, color: '#0F2235', margin: 0 }}>{val}</p>
              <p style={{ fontSize: '13px', color: '#5F6B79', marginTop: '4px', marginBottom: 0 }}>{label}</p>
            </div>
          ))}
        </div>
        <div style={{ height: '80px', background: 'linear-gradient(to right,#B9C0FF,#7C89FF,#B9C0FF)', borderRadius: 0, opacity: .4 }} />
      </div>
    </main>
  )
}
