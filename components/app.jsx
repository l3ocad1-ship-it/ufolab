const { useState } = React;

function App() {
  const [ready, setReady] = useState(false);

  return (
    <>
      {!ready && <LoadingScreen onComplete={() => setReady(true)} />}
      <Navbar show={ready} />
      <UfoTweaks />
      <main>
        <Hero      ready={ready} />
        <Collection />
        <BrandStory />
        <Lifestyle />
        <Craftsmanship />
        <Footer />
      </main>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
