import { Routes, Route } from "react-router-dom"
import HeroSection from "./components/HeroSection"

function App() {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<HeroSection />} />
      </Routes>
    </div>
  )
}

export default App
