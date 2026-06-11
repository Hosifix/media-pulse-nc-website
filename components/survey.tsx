"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Send, CheckCircle2 } from "lucide-react"

const topics = ["Образование", "Технологии", "Экология", "Творчество", "Спорт", "Будущее"]

export function Survey() {
  const [submitted, setSubmitted] = useState(false)
  const [topic, setTopic] = useState<string | null>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="survey" className="relative overflow-hidden border-t border-border py-20 md:py-28">
      <div className="pointer-events-none absolute right-0 top-20 -z-0 h-72 w-72 rounded-full bg-blue/10 blur-[100px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-5xl px-4 md:px-8">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-blue">
            <span className="size-2 rounded-full bg-blue" />
            05 — твой ход
          </span>
          <h2 className="mt-3 font-heading text-giant font-extrabold uppercase tracking-tight text-balance">
            А что волнует <span className="text-blue">тебя?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-pretty text-muted-foreground">
            Заполни — и твоё мнение станет частью следующего выпуска МедиаПульс НЦ.
          </p>
        </div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-3xl border border-lime/40 bg-card p-10 text-center"
          >
            <CheckCircle2 className="size-14 text-lime" />
            <h3 className="font-heading text-2xl font-bold">Спасибо! Твой пульс пойман.</h3>
            <p className="text-muted-foreground">
              Мы услышали тебя. Следи за следующим выпуском — возможно, прозвучит именно твоя тема.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-2 rounded-full border border-border px-5 py-2 text-sm font-semibold transition-colors hover:border-lime/60"
            >
              Заполнить ещё раз
            </button>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-border bg-card p-6 md:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Имя или ник" htmlFor="name">
                <input
                  id="name"
                  name="name"
                  required
                  placeholder="Как тебя называть"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-lime"
                />
              </Field>
              <Field label="Возраст" htmlFor="age">
                <input
                  id="age"
                  name="age"
                  type="number"
                  min={10}
                  max={30}
                  required
                  placeholder="16"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-lime"
                />
              </Field>
            </div>

            <div className="mt-5">
              <Field label="Город" htmlFor="city">
                <input
                  id="city"
                  name="city"
                  required
                  placeholder="Откуда ты"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-lime"
                />
              </Field>
            </div>

            <div className="mt-6">
              <span className="mb-2 block text-sm font-medium text-muted-foreground">Главная тема</span>
              <div className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setTopic(t)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                      topic === t
                        ? "border-lime bg-lime text-primary-foreground"
                        : "border-border bg-background hover:border-lime/60"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <Field label="Короткое мнение" htmlFor="opinion">
                <textarea
                  id="opinion"
                  name="opinion"
                  rows={3}
                  required
                  placeholder="Что для тебя важно прямо сейчас?"
                  className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-lime"
                />
              </Field>
            </div>

            <button
              type="submit"
              className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-lime px-6 py-4 font-heading text-base font-bold text-primary-foreground transition-transform hover:scale-[1.02] sm:w-auto"
            >
              Отправить пульс
              <Send className="size-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </motion.form>
        )}
      </div>
    </section>
  )
}

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="mb-2 block text-sm font-medium text-muted-foreground">{label}</span>
      {children}
    </label>
  )
}
