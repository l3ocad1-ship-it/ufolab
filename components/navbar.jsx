const { useState, useEffect } = React;

function Navbar({ show }) {
  const [active, setActive] = useState('');
  const links = ['Collection', 'Story', 'Craftsmanship', 'Contact'];

  const scrollTo = (id) => {
    setActive(id);
    const el = document.getElementById(id.toLowerCase());
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!show) return;
    const ids = links.map(l => l.toLowerCase());
    const onScroll = () => {
      const scrollY = window.scrollY + window.innerHeight * 0.4;
      let current = '';
      ids.forEach(id => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= scrollY) current = id;
      });
      setActive(current ? current.charAt(0).toUpperCase() + current.slice(1) : '');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [show]);

  if (!show) return null;

  const divider = (
    <div className="nav-divider" style={{ width: '1px', height: '18px', background: 'var(--stroke)', flexShrink: 0 }} />
  );

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      display: 'flex', justifyContent: 'center',
      paddingTop: '1.1rem', paddingLeft: '1rem', paddingRight: '1rem',
      pointerEvents: 'none',
    }}>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: '3px',
        borderRadius: '9999px',
        backdropFilter: 'blur(28px)', WebkitBackdropFilter: 'blur(28px)',
        border: '1px solid rgba(255,255,255,0.055)',
        background: 'rgba(11,20,34,0.9)',
        padding: '6px 8px 6px 6px',
        boxShadow: '0 4px 40px rgba(0,0,0,0.55)',
        pointerEvents: 'all',
      }}>

        {/* Logo mark */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            width: '34px', height: '34px', borderRadius: '50%',
            background: 'var(--bg)', border: '1.5px solid var(--gold)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, cursor: 'pointer',
            animation: 'gold-glow 3.5s ease-in-out infinite',
            transition: 'transform 0.2s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          <span style={{
            fontFamily: 'var(--fdisplay)', fontStyle: 'italic',
            fontSize: '16px', color: 'var(--gold)', lineHeight: 1,
          }}>U</span>
        </div>

        {divider}

        {/* Nav links */}
        <div className="nav-links" style={{ display: 'flex', gap: '1px' }}>
          {links.map(l => (
            <button key={l} onClick={() => scrollTo(l)} style={{
              fontSize: '11px', fontWeight: 400, letterSpacing: '0.025em',
              color: active === l ? 'var(--text)' : 'var(--muted)',
              background: active === l ? 'rgba(19,29,44,0.95)' : 'transparent',
              border: 'none', borderRadius: '9999px', padding: '6px 14px',
              transition: 'color 0.2s, background 0.2s',
            }}
              onMouseEnter={e => { if (active !== l) e.currentTarget.style.color = 'var(--text)'; }}
              onMouseLeave={e => { if (active !== l) e.currentTarget.style.color = 'var(--muted)'; }}
            >{l}</button>
          ))}
        </div>

        {divider}

        {/* Acquire CTA */}
        <button style={{
          fontSize: '11px', fontWeight: 500, letterSpacing: '0.06em',
          color: 'var(--text)', background: 'transparent',
          border: '1px solid rgba(201,168,76,0.35)', borderRadius: '9999px',
          padding: '6px 16px', display: 'flex', alignItems: 'center', gap: '5px',
          transition: 'border-color 0.2s, box-shadow 0.2s',
        }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'rgba(201,168,76,0.75)';
            e.currentTarget.style.boxShadow   = '0 0 16px rgba(201,168,76,0.18)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'rgba(201,168,76,0.35)';
            e.currentTarget.style.boxShadow   = 'none';
          }}
        >
          Acquire
          <span style={{ opacity: 0.55, fontSize: '11px', lineHeight: 1 }}>↗</span>
        </button>

      </div>
    </nav>
  );
}

Object.assign(window, { Navbar });
