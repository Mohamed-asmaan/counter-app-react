import Counter from './components/Counter.jsx'
import './App.css'

/**
 * Root UI shell: keeps Counter focused on state/behavior.
 * Easier to reuse Counter elsewhere or add more routes later.
 */
function App() {
  return (
    <main className="app">
      <Counter />
    </main>
  )
}

export default App
