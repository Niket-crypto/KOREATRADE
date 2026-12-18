import { useEffect, useRef, useState } from "react"
import type { ReactNode } from "react"

export type RevealDirection = "left" | "right" | "fade"

type RevealProps = {
  children: ReactNode
  direction?: RevealDirection
  delay?: number
  className?: string
  once?: boolean
}

const HIDDEN_CLASSES: Record<RevealDirection, string> = {
  left: "-translate-x-8 opacity-0",
  right: "translate-x-8 opacity-0",
  fade: "translate-y-2 opacity-0",
}

export function Reveal({
  children,
  direction = "fade",
  delay = 0,
  className = "",
  once = true,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            if (once) observer.unobserve(entry.target)
          } else if (!once) {
            setIsVisible(false)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
    }
  }, [once])

  return (
    <div
      ref={ref}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-[opacity,transform] duration-700 ease-out will-change-transform ${
        isVisible
          ? "translate-x-0 translate-y-0 opacity-100"
          : HIDDEN_CLASSES[direction]
      } ${className}`}
    >
      {children}
    </div>
  )
}