import wideArrow from "../assets/wide_arrow.svg"
import blackImage from "../assets/image_black.jpeg"

const NAME = "MIRZA ABDUR RAHMAN"
const [FIRST_WORD, ...REST_WORDS] = NAME.toUpperCase().split(" ")
const STAGGER_MS = 35
const INITIAL_DELAY_MS = 1300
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

export default function HeroSection() {
  let charIndex = 0

  const renderWord = (word: string, key: string) => (
    <span key={key} className="inline-flex whitespace-nowrap">
      {word.split("").map((char) => {
        const currentIndex = charIndex
        const delay = INITIAL_DELAY_MS + currentIndex * STAGGER_MS
        charIndex += 1

        return (
          <span
            key={currentIndex}
            aria-hidden="true"
            className="inline-block overflow-hidden pb-[0.08em] leading-[1.05em]"
          >
            <span
              style={{ animationDelay: `${delay}ms` }}
              className="animate-letter-reveal inline-flex leading-none text-primary-on-white will-change-transform"
            >
              {char}
            </span>
          </span>
        )
      })}
    </span>
  )

  return (
    <section className="grid min-h-[90dvh] grid-rows-[30%_70%]">
      <h1
        aria-label={NAME}
        className="font-manrope flex flex-wrap content-center place-items-start justify-center gap-x-[0.3em] text-[5.5rem] font-semibold tracking-tight text-primary-on-white sm:text-[5.5rem] md:text-[6rem] lg:text-[6.5rem]"
      >
        {renderWord(FIRST_WORD, "first")}

        <span className="inline-flex flex-wrap justify-center gap-x-[0.4em]">
          {REST_WORDS.map((word, index) => renderWord(word, `rest-${index}`))}
        </span>
      </h1>

      <div className="grid grid-cols-3 px-10 py-5">
        <div className="flex flex-col items-start justify-center gap-8">
          <img className="w-5 leading-none" src={wideArrow} alt="" />
          <p className="w-80 text-[0.95rem] leading-tight text-secondary-on-white [word-spacing:0.25em] sm:text-[0.95rem] md:text-[1.05rem] lg:text-[1.15rem]">
            I build fast, modern websites optimized for performance and security
            that help businesses grow.
          </p>
          <button className="group pointer-events-auto relative flex cursor-pointer items-center justify-center overflow-hidden rounded-full bg-secondary">
            <span className="absolute inset-0 z-10 overflow-hidden rounded-[9999px/15rem]">
              <span className="relative -bottom-full block h-full w-full bg-tertiary will-change-[transform,border-radius] group-hover:animate-button-fill" />
            </span>
            <span className="relative z-20 px-7 py-5 text-[1.25rem] font-semibold text-default-white">
              CONTACT ↗
            </span>
          </button>
        </div>
        <div className="flex flex-col items-center justify-center">
          <img
            className="w-60 rounded-lg"
            src={blackImage}
            alt="black-white art"
          />
        </div>

        <div className="flex flex-col items-end justify-end p-4">
          <p className="font-mono leading-none text-secondary-on-white">
            AVAILABLE FOR WORK
          </p>
          <h2 className="text-[3.75rem] leading-none font-semibold text-secondary sm:text-[4.25rem] md:text-[4.75rem] lg:text-[5rem]">
            {formattedDate()}
          </h2>
        </div>
      </div>
    </section>
  )
}
