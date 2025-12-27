import Head from 'next/head'

export default function Home() {
  return (
    <>
      <Head>
        <title>AREX Platform</title>
        <meta name="description" content="AREX Platform frontend" />
      </Head>
      <header style={{ padding: '1rem', background: '#004080', color: '#fff' }}>
        <h1>AREX Platform</h1>
        <nav>
          <a href="#features" style={{ marginRight: '1rem', color: '#fff' }}>Features</a>
          <a href="#about" style={{ marginRight: '1rem', color: '#fff' }}>About</a>
          <a href="#contact" style={{ color: '#fff' }}>Contact</a>
        </nav>
      </header>
      <main style={{ padding: '2rem' }}>
        <section id="features">
          <h2>Features</h2>
          <p>Highlight the key capabilities of AREX here.</p>
        </section>
        <section id="about">
          <h2>About Us</h2>
          <p>Introduce AREX and your mission.</p>
        </section>
        <section id="contact">
          <h2>Contact</h2>
          <p>Email: info@arex.africa</p>
        </section>
      </main>
      <footer style={{ padding: '1rem', background: '#eee', textAlign: 'center' }}>
        <p>© {new Date().getFullYear()} AREX LTD</p>
      </footer>
    </>
  )
}
