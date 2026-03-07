import { useState } from "react"
import Navbar from "./Components/Navbar"
import Hero from "./Components/Hero"
import TrustedBy from './Components/TrustedBy'
import Services from "./Components/Services"
import OurWork from "./Components/OurWork"

function App() {

  const [theme, setTheme] = useState(localStorage.getItem("theme") ? localStorage.getItem("theme") : null)
  return (
    <div className="dark:bg-black relative">
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero />
      <TrustedBy />
      <Services />
      <OurWork />
    </div>
  )
}

export default App
