export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-lime" />
              <span className="font-heading text-xl font-bold">
                МедиаПульс<span className="text-lime"> НЦ</span>
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">
              Итоговый проект Школы юного журналиста НЦ «Россия». Медиа, где молодёжь — автор повестки.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <a href="#routes" className="transition-colors hover:text-foreground">Маршруты</a>
            <a href="#voices" className="transition-colors hover:text-foreground">Голос молодых</a>
            <a href="#factcheck" className="transition-colors hover:text-foreground">Факт или хайп</a>
            <a href="#survey" className="transition-colors hover:text-foreground">Опрос</a>
          </nav>
        </div>

        <div className="mt-10 overflow-hidden">
          <p className="font-heading text-[18vw] font-bold leading-none tracking-tighter text-stroke md:text-[12rem]">
            ПУЛЬС
          </p>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} МедиаПульс НЦ · ШЮЖ НЦ «Россия». Все мнения принадлежат их авторам.
        </p>
      </div>
    </footer>
  )
}
