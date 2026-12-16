export default function NavBar() {
  return (
    <nav className="grid grid-cols-2 items-center min-h-[10dvh] px-8 py-4 text-secondary-on-white text-[0.95rem] animate-fade-in">
      <div className="flex justify-start">Full Stack Web Developer</div>

      <div className="flex justify-end gap-3">
        <span>Services</span>
        <span>Works</span>
        <span>About</span>
        <span>Contact</span>
      </div>
    </nav>
  )
}
