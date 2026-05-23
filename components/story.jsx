const { useEffect } = React;

function BrandStory() {
  useEffect(() => {
    // Parallax on video
    gsap.to('.story-video', {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: {
        trigger: '#story', start: 'top bottom', end: 'bottom top', scrub: true,
      },
    });

    gsap.from('.story-eyebrow', {
      scrollTrigger: { trigger: '#story', start: 'top 72%' },
      opacity: 0, y: 30, duration: 0.9, ease: 'power3.out',
    });
    gsap.from('.story-headline', {
      scrollTrigger: { trigger: '#story', start: 'top 68%' },
      opacity: 0, y: 45, duration: 1.1, ease: 'power3.out', delay: 0.1,
    });
    gsap.from('.story-body', {
      scrollTrigger: { trigger: '#story', start: 'top 62%' },
      opacity: 0, y: 30, filter: 'blur(6px)', duration: 1, ease: 'power3.out', delay: 0.2,
    });
    gsap.from('.story-stat', {
      scrollTrigger: { trigger: '.story-stats', start: 'top 80%' },
      opacity: 0, y: 28, duration: 0.8, stagger: 0.14, ease: 'power3.out',
    });
  }, []);

  const stats = [
    { value: '88',  label: 'Limited pieces per model' },
    { value: '7',   label: 'Years of R&D'             },
    { value: '∞',   label: 'Year guarantee'           },
  ];

  return (
    <section id="story" style={{
      minHeight: '100vh', position: 'relative', overflow: 'hidden',
      display: 'flex', alignItems: 'center',
    }}>
      {/* Video — slightly oversize so parallax has room */}
      <video
        className="story-video"
        autoPlay muted loop playsInline
        style={{
          position: 'absolute', inset: '-8% 0', width: '100%', height: '116%',
          objectFit: 'cover',
        }}
      >
        <source src="uploads/05_cosmos_galaxia.mp4" type="video/mp4" />
      </video>

      {/* Overlays */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.62)' }} />
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '20rem',
        background: 'linear-gradient(to top, #060c17, transparent)',
      }} />
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '14rem',
        background: 'linear-gradient(to bottom, #060c17, transparent)',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 10,
        width: '100%', maxWidth: '820px',
        margin: '0 auto', padding: '8rem 2rem',
        textAlign: 'center',
      }}>
        <p className="story-eyebrow" style={{
          fontSize: '10px', letterSpacing: '0.52em', textTransform: 'uppercase',
          color: 'var(--gold)', marginBottom: '1.6rem',
          fontFamily: 'var(--fbody)', fontWeight: 400,
        }}>ORIGIN</p>

        <h2 className="story-headline" style={{
          fontFamily: 'var(--fdisplay)', fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(2.2rem, 6vw, 5rem)',
          color: 'var(--text)', lineHeight: 1.1, marginBottom: '2.2rem',
        }}>
          Conceived at the edge<br />of the observable universe.
        </h2>

        <p className="story-body" style={{
          fontSize: '15px', lineHeight: 1.85, fontWeight: 300,
          color: 'rgba(92,106,122,0.85)',
          maxWidth: '540px', margin: '0 auto 4.5rem',
        }}>
          UfoLab was born from a single conviction: that the measure
          of time is the most intimate act of human civilization.
          Our tourbillons do not merely regulate — they contemplate.
        </p>

        {/* Stats */}
        <div className="story-stats" style={{
          display: 'flex', justifyContent: 'center',
          gap: 'clamp(2rem, 6vw, 5rem)', flexWrap: 'wrap',
        }}>
          {stats.map((s, i) => (
            <div key={i} className="story-stat" style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'var(--fdisplay)', fontStyle: 'italic', fontWeight: 300,
                fontSize: 'clamp(2.2rem, 5vw, 3.6rem)',
                color: 'var(--gold)', lineHeight: 1,
              }}>{s.value}</div>
              <div style={{
                fontSize: '11px', color: 'var(--muted)',
                marginTop: '10px', letterSpacing: '0.08em',
              }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { BrandStory });
