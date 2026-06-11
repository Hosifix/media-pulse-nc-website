"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"

const links = [
  { label: "Маршруты", href: "#routes" },
  { label: "Голос молодых", href: "#voices" },
  { label: "Факт или хайп", href: "#factcheck" },
  { label: "Герой пульса", href: "#hero-pulse" },
  { label: "Опрос", href: "#survey" },
  { label: "Редакция", href: "#team" },
]

export function SiteNav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <a href="#top" className="flex items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-70" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-lime" />
          </span>
          <span className="font-heading text-lg font-bold tracking-tight">
            МедиаПульс<span className="text-lime"> НЦ</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#survey"
          className="hidden rounded-full bg-lime px-5 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105 lg:inline-block"
        >
          Пройти опрос
        </a>

        <button
          onClick={() => setOpen((o) => !o)}
          className="rounded-full border border-border p-2 text-foreground lg:hidden"
          aria-label="Меню"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-4 rounded-2xl border border-border bg-card/90 p-4 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-base text-foreground transition-colors hover:bg-secondary"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#survey"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-lime px-5 py-2.5 text-center text-sm font-semibold text-primary-foreground"
              >
                Пройти опрос
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
