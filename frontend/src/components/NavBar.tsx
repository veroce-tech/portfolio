const NAV_ITEMS = ["Services", "Works", "About", "Contact"]

export default function NavBar() {
  return (
    <nav className="grid min-h-[12dvh] animate-fade-in grid-cols-2 items-center justify-center px-8 text-[0.95rem] font-medium text-secondary-on-white">
      <div className="flex items-center justify-start">
        Full Stack Web Developer
      </div>

      <div className="flex items-center justify-end gap-3">
        {NAV_ITEMS.map((item) => (
          <span
            key={item}
            className="group relative block cursor-pointer overflow-hidden"
          >
            <span
              data-after={item}
              className="block after:absolute after:left-0 after:block after:translate-y-0 after:transition-all after:duration-500 after:ease-[cubic-bezier(0.77,0,0.175,1)] after:content-[attr(data-after)] group-hover:after:-translate-y-full"
            >
              <span className="flex transition-all duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] group-hover:-translate-y-full">
                {item}
              </span>
            </span>
          </span>
        ))}
      </div>
    </nav>
  )
}
