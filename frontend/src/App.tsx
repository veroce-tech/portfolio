import HeroSection from "./components/HeroSection"
import NavBar from "./components/NavBar"

function App() {
  return (
    <div className="min-h-dvh">
      <svg
        id="animation-slider"
        viewBox="0 0 1440 1080"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[128dvh] w-full fill-black pointer-events-none animate-curtain-up"
      >
        <path d="M 0,0 L 1440,0 L 1440,1080 Q 720,855 0,1080 Z" />
      </svg>

      <div id="hero-section">
        <div className="min-h-[12dvh]">
          <NavBar />
        </div>
        <div className="min-h-[88dvh]">
          <HeroSection />
        </div>
      </div>
    </div>
  )
}

export default App
