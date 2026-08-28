import Header from './components/Header'
import Home from './components/Home'
import About from './components/About'
import Research from './components/Research'
import Publications from './components/Publications'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Home />
        <About />
        <Research />
        <Publications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
