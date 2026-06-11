"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function HeroPulse() {
  return (
    <section id="hero-pulse" className="relative overflow-hidden border-t-2 border-border py-20 md:py-28">
      {/* giant watermark number */}
      <span className="pointer-events-none absolute -left-6 top-8 select-none font-heading text-[18rem] font-extrabold leading-none text-lime/[0.06] md:text-[26rem]">
        04
      </span>

      <div className="relative mx-auto max-w-[90rem] px-4 md:px-8">
        <div className="mb-12">
          <span className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-lime">
            <span className="size-2 rounded-full bg-lime" />
            04 — ЛИЦО ВЫПУСКА
          </span>
          <h2 className="mt-3 font-heading text-giant font-extrabold uppercase tracking-tight text-balance">
            ГЕРОЙ <span className="text-stroke-lime">ПУЛЬСА</span>
          </h2>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.85fr)_1.15fr]">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative aspect-square w-full max-w-[32rem] justify-self-start overflow-hidden rounded-3xl border border-border"
          >
            <Image src="/hero-pulse.png" alt="Герой выпуска" fill className="object-cover object-center" sizes="(min-width: 1024px) 32rem, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
            <div className="absolute bottom-5 left-5">
              <p className="font-heading text-2xl font-bold">Софья Барулина, 14</p>
              <p className="text-sm text-muted-foreground">Главный редактор МедиаПульса</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-between rounded-3xl border border-border bg-card p-8 md:p-12"
          >
            <span className="font-heading text-7xl leading-none text-lime md:text-8xl">“</span>
            <blockquote className="-mt-6 text-pretty font-heading text-3xl font-bold leading-tight tracking-tight md:text-4xl lg:text-5xl">
              Я пришла в ШЮЖ не просто научиться брать интервью. Я хочу говорить о том, что волнует моё поколение, и
              делать это нашим языком. «МедиаПульс НЦ» — это первая попытка собрать эти голоса в один настоящий выпуск.
            </blockquote>
            <div className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-3 text-sm text-muted-foreground">
              <div>
                <p className="font-heading text-2xl font-bold text-foreground">2 недели</p>
                <p>на пилот</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-foreground">15+</p>
                <p>мнений в первом выпуске</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-foreground">5</p>
                <p>рубрик на сайте</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
