const { useState, useEffect } = React;

function LoadingScreen({ onComplete }) {
  const WORDS = ['Precision', 'Mystery', 'Cosmos', 'Time'];
  const [count,    setCount]    = useState(0);
  const [wordIdx,  setWordIdx]  = useState(0);
  const [wVisible, setWVisible] = useState(true);
  const [exiting,  setExiting]  = useState(false);

  // ── Counter ──────────────────────────────────────────────
  useEffect(() => {
    const start = performance.now();
    const dur   = 2800;
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      setCount(Math.floor(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(onComplete, 650);
        }, 380);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // ── Word cycle ───────────────────────────────────────────
  useEffect(() => {
    const iv = setInterval(() => {
      setWVisible(false);
      setTimeout(() => {
        setWordIdx(i => (i + 1) % WORDS.length);
        setWVisible(true);
      }, 200);
    }, 720);
    return () => clearInterval(iv);
  }, []);

  const countStr = String(count).padStart(3, '0');

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: 'var(--bg)', padding: '2rem',
      opacity: exiting ? 0 : 1,
      transition: 'opacity 0.65s cubic-bezier(0.4,0,0.2,1)',
      pointerEvents: exiting ? 'none' : 'all',
    }}>

      {/* Top-left brand label */}
      <span style={{
        position: 'absolute', top: '2rem', left: '2rem',
        fontSize: '11px', letterSpacing: '0.42em', textTransform: 'uppercase',
        color: 'var(--muted)', fontFamily: 'var(--fbody)', fontWeight: 400,
      }}>UFOLAB</span>

      {/* Top-right — subtle tagline */}
      <span style={{
        position: 'absolute', top: '2rem', right: '2rem',
        fontSize: '11px', letterSpacing: '0.25em', textTransform: 'uppercase',
        color: 'rgba(92,106,122,0.45)', fontFamily: 'var(--fbody)',
      }}>Haute Horlogerie</span>

      {/* Center — cycling word */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center', minWidth: '320px',
      }}>
        <span style={{
          fontFamily: 'var(--fdisplay)', fontStyle: 'italic', fontWeight: 300,
          fontSize: 'clamp(3rem, 8vw, 7rem)',
          color: 'rgba(240,237,228,0.78)',
          display: 'block',
          opacity:   wVisible ? 1 : 0,
          transform: wVisible ? 'translateY(0)' : 'translateY(12px)',
          filter:    wVisible ? 'blur(0px)' : 'blur(6px)',
          transition: 'opacity 0.22s ease, transform 0.22s ease, filter 0.22s ease',
        }}>
          {WORDS[wordIdx]}
        </span>
      </div>

      {/* Bottom-right — counter */}
      <div style={{
        position: 'absolute', bottom: '2.2rem', right: '2rem',
        fontFamily: 'var(--fdisplay)', fontWeight: 300,
        fontSize: 'clamp(4.5rem, 11vw, 9rem)',
        color: 'var(--text)', lineHeight: 1,
        fontVariantNumeric: 'tabular-nums',
        letterSpacing: '-0.03em',
      }}>
        {countStr}
      </div>

      {/* Bottom-left — index label */}
      <span style={{
        position: 'absolute', bottom: '3rem', left: '2rem',
        fontSize: '10px', letterSpacing: '0.35em', textTransform: 'uppercase',
        color: 'rgba(92,106,122,0.4)', fontFamily: 'var(--fbody)',
      }}>Loading</span>

      {/* Progress bar */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: '2px', background: 'rgba(19,29,44,0.7)',
      }}>
        <div style={{
          height: '100%', width: `${count}%`,
          background: 'var(--grad)',
          boxShadow: '0 0 12px rgba(201,168,76,0.45)',
          transition: 'width 0.04s linear',
        }} />
      </div>
    </div>
  );
}

Object.assign(window, { LoadingScreen });
