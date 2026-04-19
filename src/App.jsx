import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Greeting from './components/Greeting'
import NavBar from './components/Navbar'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <main style={{ flex: 1, padding: '20px' }}>
          <NavBar />
          <Greeting />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
