import './App.css'
import Home from './pages/Home'

function App() {
  return (
    <>
      <section id="center">
        <div>
          <h1>The &quot;Uncommon&quot; Rhetorical Devices</h1>
          <p>
            As I was studying for my AP English Language and Composition exam, I noticed I could never remember these rhetorical devices.
          </p>
          <p>So I made this page to help me study. Maybe it will help you too.</p>
          <p>GitHub: ella-helix-code</p>
          <p className="flip-intro">Click any card to flip it and see the definition and an example.</p>
        </div>
      </section>
      <Home />
    </>
  )
}

export default App
