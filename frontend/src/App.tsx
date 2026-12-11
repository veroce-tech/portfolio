import HeroSection from "./components/HeroSection"
import NavBar from "./components/NavBar"

function App() {
  return (
    <div className="min-h-dvh">
      <div className="min-h-20dvh bg-green-500">
        <NavBar />
      </div>
      <div className="min-h-80dvh bg-blue-500">
        <HeroSection />
      </div>
    </div>
  )
}

export default App
