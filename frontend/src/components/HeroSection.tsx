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
    <section className="grid min-h-[88dvh] grid-rows-[auto_1fr] md:grid-rows-[30%_70%]">
      {/* Hero Heading */}
      <h1
        aria-label={NAME}
        className="font-google flex flex-wrap content-center items-start justify-center gap-x-[0.3em] px-4 text-[3.25rem] font-semibold tracking-tight text-primary-on-white sm:text-[4.5rem] md:text-[6rem] lg:text-[6.5rem]"
      >
        {renderWord(FIRST_WORD, "first")}

        <span className="inline-flex flex-wrap justify-center gap-x-[0.4em]">
          {REST_WORDS.map((word, index) => renderWord(word, `rest-${index}`))}
        </span>
      </h1>

      {/* Hero Content */}
      <div className="grid grid-cols-1 gap-10 px-6 py-5 md:grid-cols-3 md:gap-0 md:px-10">
        {/* Left Section */}
        <div className="flex flex-col items-start justify-center gap-14 md:gap-18">
          <img className="w-5 leading-none" src={wideArrow} alt="" />

          <div className="flex flex-col items-start gap-7">
            <p className="flex flex-wrap gap-y-1 font-medium text-[0.9rem] text-secondary-on-white md:text-[1rem] lg:text-[1.1rem]">
              <span className="inline-block mr-2 animate-fade-up overflow-hidden">
                I
              </span>
              <span className="inline-block mr-2 animate-fade-up overflow-hidden">
                build
              </span>
              <span className="inline-block mr-2 animate-fade-up overflow-hidden">
                sleek,
              </span>
              <span className="inline-block mr-2 animate-fade-up overflow-hidden">
                reliable
              </span>
              <span className="inline-block mr-2 animate-fade-up overflow-hidden">
                websites
              </span>
              <span className="inline-block mr-2 animate-fade-up overflow-hidden">
                for
              </span>
              <span className="inline-block mr-2 animate-fade-up overflow-hidden">
                speed
              </span>
              <span className="inline-block mr-2 animate-fade-up overflow-hidden">
                and
              </span>
              <span className="inline-block mr-2 animate-fade-up overflow-hidden">
                long-term
              </span>
              <span className="inline-block mr-2 animate-fade-up overflow-hidden">
                maintainability;
              </span>
              <span className="inline-block mr-2 animate-fade-up overflow-hidden">
                available
              </span>
              <span className="inline-block mr-2 animate-fade-up overflow-hidden">
                for
              </span>
              <span className="inline-block mr-2 animate-fade-up overflow-hidden">
                freelance
              </span>
              <span className="inline-block mr-2 animate-fade-up overflow-hidden">
                projects
              </span>
              <span className="inline-block animate-fade-up overflow-hidden">
                worldwide.
              </span>
            </p>

            {/* Contact Button */}
            <div className="animate-fade-up">
              <button
                type="button"
                className="group pointer-events-auto relative flex h-fit w-fit items-center justify-center overflow-hidden rounded-full bg-secondary px-7 py-5 text-[1.25rem] font-black uppercase tracking-wide text-default-white cursor-pointer"
              >
                {/* Background Fill */}
                <span className="absolute inset-0 z-10 block overflow-hidden">
                  <span className="block h-full w-full translate-y-full rounded-t-[15rem] bg-tertiary transition-all duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] group-hover:translate-y-0 group-hover:rounded-none" />
                </span>

                {/* Button Text */}
                <span className="relative z-20 block overflow-hidden transition-all">
                  <span
                    data-after="CONTACT ↗"
                    className="block after:absolute after:left-0 after:block after:translate-y-0 after:transition-all after:duration-500 after:ease-[cubic-bezier(0.77,0,0.175,1)] after:content-[attr(data-after)] group-hover:after:-translate-y-full"
                  >
                    <span className="flex transition-all duration-500 ease-[cubic-bezier(0.77,0,0.175,1)] group-hover:-translate-y-full">
                      CONTACT ↗
                    </span>
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Center Section */}
        <div className="flex flex-col items-center justify-center">
          <img
            className="w-60 rounded-lg"
            src={blackImage}
            alt="Monochrome editorial artwork"
          />
        </div>

        {/* Right Section */}
        <div className="flex flex-col items-start justify-end p-4 md:items-end">
          <p className="font-mono leading-none text-secondary-on-white animate-fade-up">
            AVAILABLE FOR WORK
          </p>

          <h2 className="font-google text-[3.75rem] leading-none font-semibold text-secondary sm:text-[4.25rem] md:text-[4.75rem] lg:text-[5rem] pb-1 animate-fade-up">
            {formattedDate()}
          </h2>
        </div>
      </div>
    </section>
  )
}
