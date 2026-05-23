const { useEffect } = React;

function Lifestyle() {
  useEffect(() => {
    gsap.from('[data-panel="left"]', {
      scrollTrigger: { trigger: '#lifestyle', start: 'top 82%' },
      opacity: 0, x: -50, duration: 1.1, ease: 'power3.out',
    });
    gsap.from('[data-panel="right"]', {
      scrollTrigger: { trigger: '#lifestyle', start: 'top 82%' },
      opacity: 0, x: 50, duration: 1.1, ease: 'power3.out', delay: 0.08,
    });
    gsap.from('.panel-label', {
      scrollTrigger: { trigger: '#lifestyle', start: 'top 65%' },
      opacity: 0, y: 20, duration: 0.9, stagger: 0.15, ease: 'power3.out', delay: 0.3,
    });
  }, []);

  const overlayStyle = {
    position: 'absolute', inset: 0,
    background: 'linear-gradient(to top, rgba(6,12,23,0.82) 0%, rgba(6,12,23,0.08) 55%, transparent 100%)',
  };

  const labelStyle = {
    position: 'absolute', bottom: '2.2rem', left: '2.2rem',
    fontFamily: 'var(--fdisplay)', fontStyle: 'italic', fontWeight: 300,
    fontSize: 'clamp(1rem, 2.2vw, 1.5rem)', color: 'var(--text)',
    zIndex: 2,
  };

  const tagStyle = {
    display: 'block', fontSize: '10px', letterSpacing: '0.38em',
    textTransform: 'uppercase', color: 'var(--muted)',
    fontFamily: 'var(--fbody)', fontStyle: 'normal',
    marginBottom: '0.5rem',
  };

  return (
    <section id="lifestyle" data-lifestyle="" style={{
      display: 'flex', height: '80vh', minHeight: '400px',
      overflow: 'hidden',
    }}>

      {/* ── Left panel — Businessman ── */}
      <div data-panel="left" style={{
        flex: 1, position: 'relative', overflow: 'hidden',
      }}>
        <video autoPlay muted loop playsInline style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover',
        }}>
          <source src={"uploads/06_businessman_monta\u00f1a.mp4"} type="video/mp4" />
        </video>
        <div style={overlayStyle} />
        <div className="panel-label" style={labelStyle}>
          <span style={tagStyle}>Summit Series</span>
          For those who summit.
        </div>
      </div>

      {/* ── Vertical hairline divider ── */}
      <div style={{
        width: '1px', flexShrink: 0, zIndex: 5,
        background: 'linear-gradient(to bottom, transparent, rgba(201,168,76,0.25) 30%, rgba(201,168,76,0.25) 70%, transparent)',
      }} />

      {/* ── Right panel — Range Rover ── */}
      <div data-panel="right" style={{
        flex: 1, position: 'relative', overflow: 'hidden',
      }}>
        <video autoPlay muted loop playsInline style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover',
        }}>
          <source src="uploads/07_range_rover.mp4" type="video/mp4" />
        </video>
        <div style={overlayStyle} />
        <div className="panel-label" style={labelStyle}>
          <span style={tagStyle}>Arrival Edition</span>
          For those who arrive.
        </div>
      </div>

    </section>
  );
}

Object.assign(window, { Lifestyle });
