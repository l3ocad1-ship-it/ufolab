const { useEffect } = React;

const FOOTER_MARQUEE = 'ACQUIRE YOUR UFOLAB · ';

function Footer() {
  useEffect(() => {
    gsap.from('.footer-cta > *', {
      scrollTrigger: { trigger: '#contact', start: 'top 80%' },
      opacity: 0, y: 38, duration: 1.05, stagger: 0.13, ease: 'power3.out',
    });
    gsap.from('.footer-bar > *', {
      scrollTrigger: { trigger: '.footer-bar', start: 'top 95%' },
      opacity: 0, y: 15, duration: 0.8, stagger: 0.08, ease: 'power3.out',
    });
  }, []);

  const footerText = FOOTER_MARQUEE.repeat(6);

  return (
    <footer id="contact" style={{
      position: 'relative', overflow: 'hidden',
      paddingTop: '6rem', paddingBottom: 0,
    }}>

      {/* ── Background video — flipped vertically ── */}
      <video autoPlay muted loop playsInline style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        objectFit: 'cover', transform: 'scaleY(-1)',
      }}>
        <source src="uploads/08_whiskey_moody.mp4" type="video/mp4" />
      </video>
      <div style={{
        position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.78)',
      }} />
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '10rem',
        background: 'linear-gradient(to bottom, #060c17, transparent)',
      }} />

      {/* ── Ghost marquee ── */}
      <div style={{
        position: 'relative', zIndex: 2,
        overflow: 'hidden', marginBottom: '4.5rem',
      }}>
        <div style={{
          display: 'inline-flex', whiteSpace: 'nowrap',
          animation: 'marquee-left 38s linear infinite',
        }}>
          <span style={{
            fontFamily: 'var(--fdisplay)', fontStyle: 'italic', fontWeight: 300,
            fontSize: 'clamp(2.2rem, 5.5vw, 5rem)',
            color: 'rgba(240,237,228,0.08)',
            letterSpacing: '0.04em',
          }}>
            {footerText + footerText}
          </span>
        </div>
      </div>

      {/* ── CTA block ── */}
      <div className="footer-cta" style={{
        position: 'relative', zIndex: 2,
        textAlign: 'center', padding: '0 2rem 5.5rem',
        maxWidth: '680px', margin: '0 auto',
      }}>
        <h2 style={{
          fontFamily: 'var(--fdisplay)', fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(2rem, 5vw, 4rem)',
          color: 'var(--text)', lineHeight: 1.1,
          marginBottom: '2.8rem',
        }}>
          Ready to transcend time?
        </h2>

        <a
          href="mailto:contact@ufolab.com"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            padding: '14px 34px',
            border: '1px solid rgba(201,168,76,0.4)',
            borderRadius: '9999px', color: 'var(--text)',
            fontFamily: 'var(--fbody)', fontSize: '13px',
            letterSpacing: '0.07em',
            transition: 'border-color 0.25s, box-shadow 0.25s, color 0.25s',
            marginBottom: '1.8rem',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'var(--gold)';
            e.currentTarget.style.boxShadow   = '0 0 22px rgba(201,168,76,0.2)';
            e.currentTarget.style.color       = 'var(--gold)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)';
            e.currentTarget.style.boxShadow   = 'none';
            e.currentTarget.style.color       = 'var(--text)';
          }}
        >
          contact@ufolab.com
          <span style={{ opacity: 0.5, fontSize: '12px' }}>↗</span>
        </a>

        <p style={{
          fontSize: '10px', color: 'var(--muted)',
          letterSpacing: '0.35em', textTransform: 'uppercase',
          display: 'block',
        }}>
          Appointments by request only.
        </p>
      </div>

      {/* ── Footer bar ── */}
      <div className="footer-bar" style={{
        position: 'relative', zIndex: 2,
        borderTop: '1px solid rgba(19,29,44,0.7)',
        padding: '1.4rem 2.5rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '1rem',
      }}>
        <span style={{ fontSize: '11px', color: 'var(--muted)', letterSpacing: '0.05em' }}>
          UfoLab © MMXXIV
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '20px', height: '1px', background: 'rgba(201,168,76,0.2)' }} />
          <span style={{ color: 'var(--gold)', fontSize: '8px', opacity: 0.5 }}>●</span>
          <div style={{ width: '20px', height: '1px', background: 'rgba(201,168,76,0.2)' }} />
        </div>
        <div style={{ display: 'flex', gap: '2rem' }}>
          {['Instagram', 'WhatsApp', 'Press'].map(l => (
            <a key={l} href="#" style={{
              fontSize: '11px', color: 'var(--muted)',
              letterSpacing: '0.07em', transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--muted)'}
            >{l}</a>
          ))}
        </div>
      </div>

    </footer>
  );
}

Object.assign(window, { Footer });
