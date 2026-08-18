import { useState } from 'react'
import { Splash } from './components/Splash'
import { Dashboard } from './components/Dashboard'
import './App.css'

function App() {
  const [started, setStarted] = useState(false)

  return started ? <Dashboard /> : <Splash onStart={() => setStarted(true)} />
}

export default App