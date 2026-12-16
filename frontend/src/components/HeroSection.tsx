export default function HeroSection() {
  const name = "MIRZA ABDUR RAHMAN"
  const [first, ...rest] = name.toUpperCase().split(" ")
  const staggerMs = 35
  const initialDelayMs = 1400
  let charIndex = 0

  const renderWord = (word: string, key: string) => (
    <span key={key} className="inline-flex whitespace-nowrap">
      {word.split("").map((char) => {
        const currentIndex = charIndex
        const delay = initialDelayMs + currentIndex * staggerMs
        charIndex += 1

        return (
          <span
            key={currentIndex}
            aria-hidden="true"
            className="inline-block overflow-hidden leading-[1.05em] pb-[0.05em]"
          >
            <span
              style={{ animationDelay: `${delay}ms` }}
              className="inline-flex animate-letter-reveal will-change-transform"
            >
              {char}
            </span>
          </span>
        )
      })}
    </span>
  )

  return (
    <section className="grid grid-[30%_70%] min-h-[90dvh] p-6">
      <h1
        aria-label={name}
        className="flex flex-wrap justify-center items-center content-center gap-x-[0.4em] text-4xl font-bold sm:text-6xl md:text-7xl lg:text-8xl tracking-tight font-manrope text-primary-on-white"
      >
        {renderWord(first, "first")}

        <span className="inline-flex flex-wrap justify-center gap-x-[0.4em]">
          {rest.map((word, index) => renderWord(word, `rest-${index}`))}
        </span>
      </h1>
      <section className="grid grid-cols-3 p-4">
        <div className="flex flex-col justify-center items-center"></div>
        <div className="flex flex-col justify-center items-center"></div>
        <div className="flex flex-col justify-center items-center"></div>
      </section>
    </section>
  )
}
