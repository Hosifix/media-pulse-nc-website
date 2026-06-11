"use client"

import { motion } from "framer-motion"

/* Abstract animated background: floating shapes, zigzags, curves, dots, blobs */
export function BackgroundShapes() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* radial glows */}
      <motion.div
        className="absolute -top-40 left-1/4 h-[40rem] w-[40rem] rounded-full bg-lime/10 blur-[120px]"
        animate={{ x: [0, 60, 0], y: [0, 30, 0] }}
        transition={{ duration: 16, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -right-40 h-[36rem] w-[36rem] rounded-full bg-blue/12 blur-[120px]"
        animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
        transition={{ duration: 19, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-0 h-[30rem] w-[30rem] rounded-full bg-magenta/10 blur-[120px]"
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      {/* big zigzag streak */}
      <motion.svg
        className="absolute left-[4%] top-[20%] w-56 text-lime/60 md:w-72"
        viewBox="0 0 200 50"
        fill="none"
        animate={{ y: [0, -24, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        <path
          d="M2 25 L24 4 L46 25 L68 4 L90 25 L112 4 L134 25 L156 4 L178 25 L198 6"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </motion.svg>

      {/* sweeping curve */}
      <motion.svg
        className="absolute right-[6%] top-[26%] w-56 text-blue/55 md:w-72"
        viewBox="0 0 180 90"
        fill="none"
        animate={{ y: [0, 26, 0], x: [0, -16, 0] }}
        transition={{ duration: 9, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        <path d="M4 86 C40 4 140 4 176 86" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </motion.svg>

      {/* wavy line bottom */}
      <motion.svg
        className="absolute bottom-[18%] right-[20%] w-64 text-magenta/45"
        viewBox="0 0 240 30"
        fill="none"
        animate={{ x: [0, 20, 0] }}
        transition={{ duration: 11, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        <path
          d="M2 15 Q20 0 40 15 T80 15 T120 15 T160 15 T200 15 T238 15"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </motion.svg>

      {/* rotating dashed ring */}
      <motion.svg
        className="absolute bottom-[12%] left-[14%] w-32 text-lime/45"
        viewBox="0 0 100 100"
        fill="none"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      >
        <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="3" strokeDasharray="16 12" />
      </motion.svg>

      {/* counter-rotating triangle */}
      <motion.svg
        className="absolute left-[40%] bottom-[8%] w-20 text-blue/50"
        viewBox="0 0 100 100"
        fill="none"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      >
        <path d="M50 8 L92 84 L8 84 Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      </motion.svg>

      {/* outlined star */}
      <motion.svg
        className="absolute right-[14%] top-[58%] w-16 text-magenta/55"
        viewBox="0 0 24 24"
        fill="none"
        animate={{ rotate: [0, 20, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        <path
          d="M12 2 L14.5 9.5 L22 12 L14.5 14.5 L12 22 L9.5 14.5 L2 12 L9.5 9.5 Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </motion.svg>

      {/* plus marks */}
      <motion.div
        className="absolute right-[24%] bottom-[28%] font-heading text-6xl text-lime/60"
        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      >
        +
      </motion.div>
      <motion.div
        className="absolute left-[46%] top-[12%] font-heading text-4xl text-blue/60"
        animate={{ scale: [1, 1.4, 1], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1 }}
      >
        +
      </motion.div>
      <motion.div
        className="absolute left-[12%] top-[60%] font-heading text-3xl text-magenta/60"
        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 }}
      >
        ✦
      </motion.div>
    </div>
  )
}
