const ITEMS = [
  "ГОЛОС МОЛОДЫХ",
  "ФАКТ ИЛИ ХАЙП",
  "ГЕРОЙ ПУЛЬСА",
  "РЕПОРТАЖ С ПОЛЯ",
  "ШЮЖ · НЦ РОССИЯ",
  "МЕДИА БУДУЩЕГО",
  "ПОВЕСТКА · НАША",
]

const ITEMS_2 = [
  "BREAKING",
  "МЫ ПИШЕМ ПРАВИЛА",
  "NO FILTER",
  "ПУЛЬС ЭПОХИ",
  "ЖИВОЙ ЭФИР",
  "ТВОЙ ГОЛОС = НОВОСТЬ",
  "21:00 МСК",
]

function Row({
  items,
  reverse = false,
  speed = "",
  outline = false,
}: {
  items: string[]
  reverse?: boolean
  speed?: string
  outline?: boolean
}) {
  const content = [...items, ...items]
  return (
    <div className="flex w-max">
      <ul className={`flex w-max items-center ${reverse ? "marquee-track-reverse" : "marquee-track"} ${speed}`}>
        {content.map((item, i) => (
          <li key={i} className="flex items-center">
            <span
              className={`px-5 font-heading text-3xl font-extrabold uppercase tracking-tight md:text-5xl ${
                outline ? "text-stroke" : ""
              }`}
            >
              {item}
            </span>
            <span className={`text-2xl md:text-4xl ${outline ? "text-foreground" : "text-primary-foreground"}`}>
              {i % 2 === 0 ? "✦" : "/"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function NewsTicker() {
  return (
    <section aria-label="Новостная лента" className="ticker-paused relative overflow-hidden">
      {/* Top lime row */}
      <div className="relative -rotate-1 scale-105 border-y-2 border-foreground bg-lime py-3 text-primary-foreground">
        <div className="overflow-hidden">
          <Row items={ITEMS} speed="marquee-fast" />
        </div>
      </div>

      {/* Bottom dark outlined row */}
      <div className="relative -mt-1 rotate-1 scale-105 border-y-2 border-lime bg-background py-3">
        <div className="overflow-hidden">
          <Row items={ITEMS_2} reverse outline />
        </div>
      </div>

      {/* spinning live badge */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 md:block">
        <div className="spin-slow flex size-28 items-center justify-center rounded-full border-2 border-magenta bg-background/80 backdrop-blur">
          <svg viewBox="0 0 100 100" className="size-full">
            <defs>
              <path id="circlePath" d="M 50,50 m -34,0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0" />
            </defs>
            <text className="fill-magenta font-heading text-[11px] font-bold uppercase tracking-[0.2em]">
              <textPath href="#circlePath">МЕДИА ПУЛЬС · LIVE · МЕДИА ПУЛЬС · </textPath>
            </text>
          </svg>
        </div>
      </div>
    </section>
  )
}
