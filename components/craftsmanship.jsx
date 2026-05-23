const { useState, useEffect } = React;

const STATS = [
  { target: 312, suffix: '',   label: 'Hand-finished components', decimal: false },
  { target: 88,  suffix: 'h',  label: 'Assembly time per piece',  decimal: false },
  { target: 0.1, suffix: 'mm', label: 'Tourbillon tolerance',     decimal: true  },
];

const MARQUEE_TEXT = 'SWISS MECHANICAL · ALIEN SOUL · BEYOND TIME · UFOLAB · HAUTE HORLOGERIE · ';

function Craftsmanship() {
  const [counts, setCounts] = useState([0, 0, 0]);

  useEffect(() => {
    // Stat cards entrance
    gsap.from('.craft-stat', {
      scrollTrigger: { trigger: '#craftsmanship', start: 'top 76%' },
      opacity: 0, y: 45, duration: 0.95, stagger: 0.14, ease: 'power3.out',
    });

    // Animated counters — fire once on enter
    ScrollTrigger.create({
      trigger: '#craftsmanship',
      start: 'top 70%',
      once: true,
      onEnter: () => {
        STATS.forEach((stat, i) => {
          const obj = { v: 0 };
          gsap.to(obj, {
            v: stat.target,
            duration: 2.4,
            ease: 'power2.out',
            onUpdate: () => {
              setCounts(prev => {
                const next = [...prev];
                next[i] = stat.decimal
                  ? parseFloat(obj.v.toFixed(1))
                  : Math.round(obj.v);
                return next;
              });
            },
          });
        });
      },
    });

    // Section header
    gsap.from('.craft-header > *', {
      scrollTrigger: { trigger: '#craftsmanship', start: 'top 80%' },
      opacity: 0, y: 30, duration: 0.9, stagger: 0.1, ease: 'power3.out',
    });
  }, []);

  const repeated = MARQUEE_TEXT.repeat(5);

  return (
    <section id="craftsmanship" style={{
      background: 'var(--surface)',
      borderTop: '1px solid var(--stroke)',
      borderBottom: '1px solid var(--stroke)',
      padding: '6rem 2rem 0',
      overflow: 'hidden',
    }}>

      {/* Section eyebrow */}
      <div className="craft-header" style={{ textAlign: 'center', marginBottom: '4.5rem' }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: '14px', marginBottom: '1rem',
        }}>
          <div style={{ width: '28px', height: '1px', background: 'var(--gold)', opacity: 0.6 }} />
          <span style={{ fontSize: '10px', letterSpacing: '0.47em', textTransform: 'uppercase', color: 'var(--muted)' }}>
            Craftsmanship
          </span>
          <div style={{ width: '28px', height: '1px', background: 'var(--gold)', opacity: 0.6 }} />
        </div>
        <h2 style={{
          fontFamily: 'var(--fdisplay)', fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(1.8rem, 4vw, 3rem)', color: 'var(--text)', lineHeight: 1.1,
        }}>
          Obsessive precision,<br /><em>at every scale.</em>
        </h2>
      </div>

      {/* Stats row */}
      <div style={{
        maxWidth: '900px', margin: '0 auto 5.5rem',
        display: 'flex', justifyContent: 'center',
        gap: 'clamp(2.5rem, 7vw, 6rem)', flexWrap: 'wrap',
      }}>
        {STATS.map((stat, i) => (
          <div key={i} className="craft-stat" style={{ textAlign: 'center' }}>
            {/* Number */}
            <div style={{
              fontFamily: 'var(--fdisplay)', fontStyle: 'italic', fontWeight: 300,
              fontSize: 'clamp(3.5rem, 8vw, 6.5rem)',
              color: 'var(--gold)', lineHeight: 1,
              letterSpacing: '-0.025em',
              background: 'var(--grad)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              {counts[i]}{stat.suffix}
            </div>
            {/* Divider */}
            <div style={{
              width: '24px', height: '1px', background: 'rgba(201,168,76,0.35)',
              margin: '1rem auto 0.9rem',
            }} />
            {/* Label */}
            <div style={{
              fontSize: '11px', color: 'var(--muted)',
              letterSpacing: '0.1em', textTransform: 'uppercase',
              maxWidth: '130px',
            }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Marquee strip */}
      <div style={{
        borderTop: '1px solid var(--stroke)',
        padding: '1.6rem 0',
        overflow: 'hidden',
      }}>
        <div style={{
          display: 'inline-flex',
          animation: 'marquee-left 32s linear infinite',
          whiteSpace: 'nowrap',
        }}>
          <span style={{
            fontSize: '10px', letterSpacing: '0.5em', textTransform: 'uppercase',
            color: 'rgba(92,106,122,0.3)', fontFamily: 'var(--fbody)',
          }}>
            {repeated + repeated}
          </span>
        </div>
      </div>

    </section>
  );
}

Object.assign(window, { Craftsmanship });
