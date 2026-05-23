const { useState, useEffect } = React;

const CARDS = [
  { id: 1, name: 'Cosmos I',    price: 'CHF 28,500', tag: 'Golden Summit Edition',  src: 'uploads/02_monta\u00f1a_amanecer.mp4',  span: 7, h: '540px' },
  { id: 2, name: 'Aqua Nebula', price: 'CHF 31,000', tag: 'Water Resistance 300m',  src: 'uploads/03_bajo_el_agua.mp4',            span: 5, h: '540px' },
  { id: 3, name: 'Stellar',     price: 'CHF 24,900', tag: 'Limited 88 pieces',      src: 'uploads/04_studio_rayos_blancos.mp4',    span: 5, h: '500px' },
  { id: 4, name: 'Origin',      price: 'CHF 19,500', tag: 'Signature Edition',      src: 'uploads/01_hero_rayos_dorados.mp4',      span: 7, h: '500px' },
];

function BentoCard({ card }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      data-bento-card=""
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        gridColumn: `span ${card.span}`,
        height: card.h,
        position: 'relative', borderRadius: '20px', overflow: 'hidden',
        border: `1px solid ${hov ? 'rgba(201,168,76,0.32)' : 'rgba(19,29,44,0.8)'}`,
        cursor: 'pointer',
        boxShadow: hov ? '0 0 45px rgba(201,168,76,0.07)' : 'none',
        transition: 'border-color 0.35s ease, box-shadow 0.35s ease',
      }}
    >
      {/* Video */}
      <video autoPlay muted loop playsInline style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover',
        transform: hov ? 'scale(1.06)' : 'scale(1)',
        transition: 'transform 0.75s cubic-bezier(0.25,0.46,0.45,0.94)',
      }}>
        <source src={card.src} type="video/mp4" />
      </video>

      {/* Gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(6,12,23,0.92) 0%, rgba(6,12,23,0.18) 55%, transparent 100%)',
      }} />

      {/* Card number — always visible, subtle */}
      <div style={{
        position: 'absolute', top: '1.4rem', right: '1.4rem',
        fontSize: '10px', letterSpacing: '0.35em', color: 'rgba(92,106,122,0.5)',
        fontFamily: 'var(--fbody)', fontWeight: 400,
      }}>
        {String(card.id).padStart(2, '0')}
      </div>

      {/* Card name — always at bottom, small */}
      <div style={{
        position: 'absolute', bottom: '1.6rem', left: '1.6rem', right: '1.6rem',
      }}>
        <p style={{
          fontFamily: 'var(--fdisplay)', fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
          color: 'var(--text)', marginBottom: '0.4rem', lineHeight: 1,
        }}>{card.name}</p>

        {/* Hover reveal */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          opacity: hov ? 1 : 0,
          transform: hov ? 'translateY(0)' : 'translateY(6px)',
          transition: 'opacity 0.3s ease, transform 0.3s ease',
        }}>
          <span style={{
            fontSize: '11px', color: 'var(--gold)',
            fontFamily: 'var(--fbody)', letterSpacing: '0.08em',
          }}>{card.price}</span>
          <span style={{ width: '1px', height: '10px', background: 'rgba(201,168,76,0.35)', display: 'inline-block' }} />
          <span style={{
            fontSize: '10px', color: 'var(--muted)',
            letterSpacing: '0.12em', textTransform: 'uppercase',
          }}>{card.tag}</span>
        </div>
      </div>
    </div>
  );
}

function Collection() {
  useEffect(() => {
    gsap.from('.col-header > *', {
      scrollTrigger: { trigger: '#collection', start: 'top 82%' },
      opacity: 0, y: 35, duration: 0.95, stagger: 0.1, ease: 'power3.out',
    });
    gsap.from('[data-bento-card]', {
      scrollTrigger: { trigger: '[data-bento-grid]', start: 'top 78%' },
      opacity: 0, y: 55, duration: 0.85, stagger: 0.09, ease: 'power3.out',
    });
  }, []);

  return (
    <section id="collection" style={{
      background: 'var(--bg)', padding: '7rem 2rem 5rem',
    }}>
      <div style={{ maxWidth: '1380px', margin: '0 auto' }}>

        {/* Header */}
        <div className="col-header" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: '14px', marginBottom: '1.1rem',
          }}>
            <div style={{ width: '30px', height: '1px', background: 'var(--gold)', opacity: 0.6 }} />
            <span style={{ fontSize: '10px', letterSpacing: '0.47em', textTransform: 'uppercase', color: 'var(--muted)' }}>
              The Collection
            </span>
            <div style={{ width: '30px', height: '1px', background: 'var(--gold)', opacity: 0.6 }} />
          </div>
          <h2 style={{
            fontFamily: 'var(--fdisplay)', fontWeight: 300,
            fontSize: 'clamp(2rem, 5.5vw, 4rem)',
            color: 'var(--text)', lineHeight: 1.06,
          }}>
            Masterpieces of <em>another world</em>
          </h2>
          <p style={{
            marginTop: '1rem', color: 'var(--muted)',
            fontSize: '13px', letterSpacing: '0.06em',
          }}>
            Three timepieces. One obsession. Zero compromises.
          </p>
        </div>

        {/* Bento grid */}
        <div data-bento-grid="" style={{
          display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '14px',
        }}>
          {CARDS.map(c => <BentoCard key={c.id} card={c} />)}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Collection, BentoCard });
