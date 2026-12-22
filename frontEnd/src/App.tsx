import './App.css'
import bearAnim from './assets/Bearhappyanim.gif'
import bunnyAnim from './assets/Bunnyhappyanim.gif'
import deerAnim from './assets/Deerhappyanim.gif'

function App() {

  return (
    <>
    <head>
    <title>Studymon | Study companion and habit tracker</title>
    </head>
    <main>
      <section>
      <h1>Meet Studymon</h1>
      <p>Academic habit tracker and study buddy</p>
      <button>
        <p>Get Started</p>
      </button>
      </section>
      <section>
        <article className="container">
          <h2>Step one</h2>
          <p className="step">Start by setting your study goals and catching your first companion.</p>
          <img className="left"src={bearAnim} alt="Happy Bear Animation" />
        </article>
        <article className="container">
          <h2>Step two</h2>
          <p className="step">Power up and customize your companion by maintaining consistent study habits.</p>
          <img className="right" src={bunnyAnim} alt="Happy Bunny Animation" />
        </article>
        <article className="container">
          <h2>Step three</h2>
          <p className="step">Battle your friends and complete challenges with your companion.</p>
          <img className="left" src={deerAnim} alt="Happy Deer Animation" />
        </article>
      </section>
    </main>
    </>
  )
}

export default App
