const { useEffect } = React;

function Hero({ ready }) {
  useEffect(() => {
    if (!ready) return;
    // Immediately set elements to initial animation state
    gsap.set('.hero-name', { opacity: 0, y: 72, filter: 'blur(0px)' });
    gsap.set('.hero-fade', { opacity: 0, y: 30, filter: 'blur(10px)' });

    const tl = gsap.timeline({ ease: 'power3.out', delay: 0.15 });
    tl.to('.hero-name', { opacity: 1, y: 0, duration: 1.45 })
      .to('.hero-fade', {
        opacity: 1, y: 0, filter: 'blur(0px)',
        duration: 1.1, stagger: 0.16,
      }, '-=0.9');

    return () => tl.kill();
  }, [ready]);

  return (
    <section id="hero" style={{
      position: 'relative', height: '100vh', minHeight: '600px',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
    }}>

      {/* ── Background video ── */}
      <video autoPlay muted loop playsInline style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover',
      }}>
        <source src="uploads/01_hero_rayos_dorados.mp4" type="video/mp4" />
      </video>

      {/* ── Dark overlay ── */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'rgba(0,0,0,var(--overlay-opacity))',
      }} />

      {/* ── Bottom fade to bg ── */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '22rem',
        background: 'linear-gradient(to top, #060c17 0%, rgba(6,12,23,0.5) 60%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      {/* ── Subtle top vignette ── */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '14rem',
        background: 'linear-gradient(to bottom, rgba(6,12,23,0.55), transparent)',
        pointerEvents: 'none',
      }} />

      {/* ── Content ── */}
      <div style={{
        position: 'relative', zIndex: 10,
        textAlign: 'center', padding: '0 1.5rem',
        maxWidth: '1100px', width: '100%',
      }}>
        {/* Eyebrow */}
        <p className="hero-fade" style={{
          fontSize: '10px', letterSpacing: '0.52em', textTransform: 'uppercase',
          color: 'var(--muted)', marginBottom: '2.8rem',
          fontFamily: 'var(--fbody)', fontWeight: 400,
        }}>
          HAUTE HORLOGERIE · EST. MMXXIV
        </p>

        {/* Brand name */}
        <h1 className="hero-name" style={{
          fontFamily: 'var(--fdisplay)', fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(5.5rem, 15vw, 13rem)',
          lineHeight: 0.87, letterSpacing: '-0.025em',
          color: 'var(--text)', marginBottom: '1.6rem',
        }}>
          UfoLab
        </h1>

        {/* Tagline */}
        <p className="hero-fade" style={{
          fontFamily: 'var(--fdisplay)', fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(1rem, 2.4vw, 1.6rem)',
          color: 'rgba(240,237,228,0.58)', lineHeight: 1.65,
          marginBottom: '3.2rem',
        }}>
          Beyond Time.<br />Beyond This World.
        </p>

        {/* CTA row */}
        <div className="hero-fade" style={{
          display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap',
        }}>
          <button
            style={{
              background: 'var(--grad)', color: '#060c17',
              border: 'none', borderRadius: '9999px',
              padding: '14px 30px', fontSize: '12px',
              fontWeight: 500, letterSpacing: '0.08em',
              transition: 'transform 0.22s, box-shadow 0.22s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform  = 'scale(1.05)';
              e.currentTarget.style.boxShadow  = '0 6px 28px rgba(201,168,76,0.35)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform  = 'scale(1)';
              e.currentTarget.style.boxShadow  = 'none';
            }}
          >Explore Collection</button>

          <button
            style={{
              background: 'transparent', color: 'var(--text)',
              border: '1px solid var(--stroke)', borderRadius: '9999px',
              padding: '14px 30px', fontSize: '12px',
              fontWeight: 400, letterSpacing: '0.08em',
              transition: 'all 0.22s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform   = 'scale(1.05)';
              e.currentTarget.style.borderColor = 'rgba(201,168,76,0.45)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform   = 'scale(1)';
              e.currentTarget.style.borderColor = 'var(--stroke)';
            }}
          >Our Story</button>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div style={{
        position: 'absolute', bottom: '2.8rem', left: '50%',
        transform: 'translateX(-50%)', zIndex: 10,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px',
      }}>
        <span style={{
          fontSize: '9px', letterSpacing: '0.38em', textTransform: 'uppercase',
          color: 'var(--muted)', fontFamily: 'var(--fbody)',
        }}>SCROLL</span>
        <div style={{
          width: '1px', height: '46px',
          background: 'rgba(92,106,122,0.2)', position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '45%',
            background: 'linear-gradient(to bottom, transparent, var(--gold))',
            animation: 'scroll-line 1.7s ease-in-out infinite',
          }} />
        </div>
      </div>

    </section>
  );
}

Object.assign(window, { Hero });
