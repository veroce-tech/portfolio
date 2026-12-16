import wideArrow from "../assets/wide_arrow.svg"
import blackImage from "../assets/image_black.jpeg"

export default function HeroSection() {
  const name = "MIRZA ABDUR RAHMAN"
  const [first, ...rest] = name.toUpperCase().split(" ")
  let charIndex = 0

  const SHORT_MONTHS = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC",
  ]

  function formattedDate(date: Date = new Date()): string {
    const month = SHORT_MONTHS[date.getMonth()]
    const year = date.getFullYear().toString().slice(-2)
    return `${month}'${year}`
  }

  const renderWord = (word: string, key: string) => {
    const staggerMs = 35
    const initialDelayMs = 1300

    return (
      <span key={key} className="inline-flex whitespace-nowrap">
        {word.split("").map((char) => {
          const currentIndex = charIndex
          const delay = initialDelayMs + currentIndex * staggerMs
          charIndex += 1

          return (
            <span
              key={currentIndex}
              aria-hidden="true"
              className="inline-block overflow-hidden leading-[1.05em] pb-[0.08em]"
            >
              <span
                style={{ animationDelay: `${delay}ms` }}
                className="inline-flex text-primary-on-white animate-letter-reveal will-change-transform leading-none"
              >
                {char}
              </span>
            </span>
          )
        })}
      </span>
    )
  }

  return (
    <section className="grid grid-rows-[30%_70%] min-h-[90dvh]">
      <h1
        aria-label={name}
        className="flex flex-wrap justify-center place-items-start content-center gap-x-[0.3em] text-[5.5rem] font-semibold sm:text-[5.5rem] md:text-[6rem] lg:text-[6.5rem] tracking-tight font-manrope text-primary-on-white"
      >
        {renderWord(first, "first")}

        <span className="inline-flex flex-wrap justify-center gap-x-[0.4em]">
          {rest.map((word, index) => renderWord(word, `rest-${index}`))}
        </span>
      </h1>
      <div className="grid grid-cols-3 py-5 px-10">
        <div className="flex flex-col justify-center items-start gap-8">
          <img className="w-5 leading-none" src={wideArrow} alt="" />
          <p className="text-secondary-on-white [word-spacing:0.25em] text-[0.95rem] sm:text-[0.95rem] md:text-[1.05rem] lg:text-[1.15rem] leading-tight w-80">
            I build fast, modern websites optimized for performance and security
            that help businesses grow.
          </p>
          <button className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-secondary px-6 py-4 text-[1rem] font-semibold text-default-white hover:cursor-pointer sm:text-[1rem] md:text-[1.15rem] lg:text-[1.25rem]">
            <span
              aria-hidden="true"
              className="absolute pointer-events-none inset-0 block z-10 bg-tertiary rounded-t-[15rem] duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] translate-y-full transition-[transform,border-radius] group-hover:rounded-none group-hover:translate-y-0"
            />
            <span className="block z-20 [text-shadow:0_1.2em_0_currentColor] ease-[cubic-bezier(0.77,0,0.175,1)] duration-500 transition-transform group-hover:translate-y-[-1.2em] overflow-hidden">
              CONTACT ↗
            </span>
          </button>
        </div>
        <div className="flex flex-col justify-center items-center">
          <img
            className="w-60 rounded-lg"
            src={blackImage}
            alt="black-white art"
          />
        </div>
        <div className="flex flex-col justify-end items-end p-4">
          <p className="font-mono text-secondary-on-white leading-none">
            AVAILABLE FOR WORK
          </p>
          <h2 className="text-secondary font-semibold leading-none gap-0 text-[3.75rem] sm:text-[4.25rem] md:text-[4.75rem] lg:text-[5rem]">
            {formattedDate()}
          </h2>
        </div>
      </div>
    </section>
  )
}
