"use client"

import React, { useEffect, useState } from "react"
import NumberFlow from "@number-flow/react"
import { motion } from "framer-motion"

const MotionNumberFlow = motion.create(NumberFlow)

interface CountdownProps {
  endDate: Date
  startDate?: Date
  className?: string
  /** Style override for the number units — defaults to the Ivoire Production dark card style */
  theme?: 'default' | 'ivoire' | 'minimal'
}

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export default function AnimatedNumberCountdown({
  endDate,
  startDate,
  className,
  theme = 'ivoire',
}: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const start = startDate ? new Date(startDate) : new Date()
      const end = new Date(endDate)
      const difference = end.getTime() - start.getTime()

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24)
        const minutes = Math.floor((difference / 1000 / 60) % 60)
        const seconds = Math.floor((difference / 1000) % 60)
        setTimeLeft({ days, hours, minutes, seconds })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)
    return () => clearInterval(timer)
  }, [endDate, startDate])

  // Minimalist version for tight spaces (like status bars)
  if (theme === 'minimal') {
    const Unit = ({ v, l }: { v: number; l: string }) => (
      <div className="flex items-baseline gap-1">
        <MotionNumberFlow
          value={v}
          format={{ minimumIntegerDigits: 2 }}
          className="font-display font-black text-4xl md:text-6xl text-white"
        />
        <span className="text-xs md:text-sm text-[#FF521B] font-black uppercase tracking-tighter">
          {l}
        </span>
      </div>
    )

    return (
      <div className={`flex items-center gap-2 md:gap-4 ${className ?? ''}`}>
        <Unit v={timeLeft.days} l="J" />
        <span className="text-white/20 text-xl md:text-3xl font-bold">:</span>
        <Unit v={timeLeft.hours} l="H" />
        <span className="text-white/20 text-xl md:text-3xl font-bold">:</span>
        <Unit v={timeLeft.minutes} l="M" />
        <span className="text-white/20 text-xl md:text-3xl font-bold">:</span>
        <Unit v={timeLeft.seconds} l="S" />
      </div>
    )
  }

  // Ivoire Production — match the dark card aesthetics of the site
  if (theme === 'ivoire') {
    const Unit = ({ v, l }: { v: number; l: string }) => (
      <div className="flex flex-col items-center gap-1 min-w-[72px] md:min-w-[100px]">
        <div className="relative w-18 h-18 md:w-28 md:h-28 bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl flex items-center justify-center overflow-hidden">
          <MotionNumberFlow
            value={v}
            format={{ minimumIntegerDigits: 2 }}
            className="font-display font-black text-3xl md:text-5xl text-white"
          />
          <span className="absolute bottom-2 right-2 md:bottom-3 md:right-3 text-[9px] md:text-xs text-[#FF521B] font-black uppercase tracking-widest">
            {l}
          </span>
        </div>
      </div>
    )

    return (
      <div className={`flex items-center gap-3 md:gap-5 ${className ?? ''}`}>
        <Unit v={timeLeft.days} l="J" />
        <span className="text-white/30 font-light text-3xl md:text-5xl mb-4">:</span>
        <Unit v={timeLeft.hours} l="H" />
        <span className="text-white/30 font-light text-3xl md:text-5xl mb-4">:</span>
        <Unit v={timeLeft.minutes} l="Min" />
        <span className="text-white/30 font-light text-3xl md:text-5xl mb-4">:</span>
        <Unit v={timeLeft.seconds} l="Sec" />
      </div>
    )
  }

  // Default theme (library original)
  return (
    <div className={`flex items-center justify-center gap-4 ${className ?? ''}`}>
      <div className="flex flex-col items-center">
        <MotionNumberFlow
          value={timeLeft.days}
          className="text-5xl font-semibold tracking-tighter"
          format={{ minimumIntegerDigits: 2 }}
        />
        <span className="text-sm text-gray-500">Days</span>
      </div>
      <div className="text-2xl font-bold">:</div>
      <div className="flex flex-col items-center">
        <MotionNumberFlow
          value={timeLeft.hours}
          className="text-5xl font-semibold tracking-tighter"
          format={{ minimumIntegerDigits: 2 }}
        />
        <span className="text-sm text-gray-500">Hours</span>
      </div>
      <div className="text-2xl font-bold">:</div>
      <div className="flex flex-col items-center">
        <MotionNumberFlow
          value={timeLeft.minutes}
          className="text-5xl font-semibold tracking-tighter"
          format={{ minimumIntegerDigits: 2 }}
        />
        <span className="text-sm text-gray-500">Minutes</span>
      </div>
      <div className="text-2xl font-bold">:</div>
      <div className="flex flex-col items-center">
        <MotionNumberFlow
          value={timeLeft.seconds}
          className="text-5xl font-semibold tracking-tighter"
          format={{ minimumIntegerDigits: 2 }}
        />
        <span className="text-sm text-gray-500">Seconds</span>
      </div>
    </div>
  )
}
