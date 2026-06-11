"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowUpRight, Play, Compass } from "lucide-react"
import { BackgroundShapes } from "./background-shapes"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-12 md:pt-32 md:pb-20">
      <BackgroundShapes />

      <div className="relative mx-auto max-w-[90rem] px-4 md:px-8">
        {/* Top mega headline spanning full width */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground backdrop-blur"
          >
            <span className="size-1.5 animate-pulse rounded-full bg-lime" />
            Спецпроект · ШЮЖ НЦ «Россия»
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-heading text-mega font-extrabold uppercase text-balance"
          >
            <span className="block">Медиа</span>
            <span className="-mt-2 block">
              <span className="text-lime">Пульс</span> <span className="text-stroke-thick">НЦ</span>
            </span>
          </motion.h1>
        </div>

        {/* Asymmetric content row */}
        <div className="mt-8 grid items-end gap-10 lg:grid-cols-[0.9fr_1.1fr] md:mt-12">
          {/* Left: portrait collage (now leads, off-axis) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative order-2 mx-auto w-full max-w-md lg:order-1 lg:mx-0"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border-2 border-foreground">
              <Image src="/hero-portrait.png" alt="Молодой автор — герой медиа" fill priority className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
            </div>

            {/* second smaller portrait */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="absolute -right-6 -top-10 hidden aspect-square w-32 rotate-6 overflow-hidden rounded-2xl border-2 border-lime sm:block"
            >
              <Image src="/hero-portrait-2.png" alt="Молодой репортёр" fill className="object-cover" />
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="absolute -left-5 bottom-12 hidden w-44 rotate-[-6deg] rounded-2xl border-2 border-foreground bg-lime p-4 text-primary-foreground sm:block"
            >
              <p className="font-heading text-sm font-bold leading-snug">«Мы не ждём повестку — мы её создаём»</p>
            </motion.div>

            <div className="absolute -right-3 top-6 rotate-3 rounded-xl bg-magenta px-4 py-2 font-heading text-sm font-extrabold uppercase text-primary-foreground">
              LIVE
            </div>
          </motion.div>

          {/* Right: copy */}
          <div className="order-1 lg:order-2 lg:pb-4">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="max-w-xl text-pretty font-heading text-3xl font-bold leading-[1.05] md:text-5xl"
            >
              Молодёжь не <span className="text-stroke-lime">объект</span> повестки.
              <br />
              Молодёжь — её <span className="text-lime">автор.</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <a
                href="#survey"
                className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:scale-105"
              >
                Пройти опрос
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#hero-pulse"
                className="group inline-flex items-center gap-2 rounded-full border-2 border-border bg-card/40 px-6 py-3 text-sm font-bold uppercase tracking-wide text-foreground backdrop-blur transition-colors hover:border-lime"
              >
                <Play className="size-4 fill-current" />
                Выпуск
              </a>
              <a
                href="#routes"
                className="group inline-flex items-center gap-2 rounded-full border-2 border-border bg-card/40 px-6 py-3 text-sm font-bold uppercase tracking-wide text-foreground backdrop-blur transition-colors hover:border-blue"
              >
                <Compass className="size-4" />
                Маршруты
              </a>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t-2 border-border pt-6"
            >
              {[
                { n: "5", l: "маршрутов" },
                { n: "100%", l: "голос молодых" },
                { n: "1", l: "пульс эпохи" },
              ].map((s) => (
                <div key={s.l}>
                  <dt className="font-heading text-4xl font-extrabold text-lime md:text-5xl">{s.n}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">{s.l}</dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </div>
      </div>
    </section>
  )
}
