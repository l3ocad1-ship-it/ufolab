const { useEffect } = React;

// ── Curated accent palettes [gold, gold-light] ───────────────────────────────
const COLOR_OPTIONS = [
  ['#C9A84C', '#F0D080'],  // Classic Gold
  ['#9EB0C8', '#C8D6E5'],  // Silver Chrome
  ['#C2826E', '#E8AFA0'],  // Rose Gold
  ['#C4C0BB', '#E0DDD8'],  // Platinum
];

const FONT_OPTIONS = ['Cormorant Garamond', 'Playfair Display', 'DM Serif Display'];

function UfoTweaks() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply CSS vars on every tweak change
  useEffect(() => {
    const pair = Array.isArray(t.goldPair) ? t.goldPair : COLOR_OPTIONS[0];
    const [gold, lt] = pair;
    const r = document.documentElement;
    r.style.setProperty('--gold',    gold);
    r.style.setProperty('--gold-lt', lt);
    r.style.setProperty('--grad',
      `linear-gradient(90deg, ${gold} 0%, ${lt} 50%, ${gold} 100%)`);
    r.style.setProperty('--overlay-opacity', String(t.overlayOpacity));
    r.style.setProperty('--fdisplay', `'${t.displayFont}', serif`);
  }, [t.goldPair, t.overlayOpacity, t.displayFont]);

  // Lazy-load alternate Google Fonts
  useEffect(() => {
    if (t.displayFont === 'Cormorant Garamond') return;
    const id = 'tweak-font-' + t.displayFont.replace(/\s/g, '-');
    if (!document.getElementById(id)) {
      const link  = document.createElement('link');
      link.id     = id;
      link.rel    = 'stylesheet';
      link.href   = `https://fonts.googleapis.com/css2?family=${
        encodeURIComponent(t.displayFont)}:ital,wght@0,300;0,400;1,300;1,400&display=swap`;
      document.head.appendChild(link);
    }
  }, [t.displayFont]);

  return (
    <TweaksPanel title="UfoLab">

      <TweakSection label="Accent">
        <TweakColor
          label="Color scheme"
          value={t.goldPair}
          options={COLOR_OPTIONS}
          onChange={v => setTweak('goldPair', v)}
        />
      </TweakSection>

      <TweakSection label="Video">
        <TweakSlider
          label="Overlay darkness"
          value={t.overlayOpacity}
          min={0.15} max={0.72} step={0.01}
          onChange={v => setTweak('overlayOpacity', v)}
        />
      </TweakSection>

      <TweakSection label="Typography">
        <TweakSelect
          label="Display typeface"
          value={t.displayFont}
          options={FONT_OPTIONS}
          onChange={v => setTweak('displayFont', v)}
        />
      </TweakSection>

    </TweaksPanel>
  );
}

Object.assign(window, { UfoTweaks });
