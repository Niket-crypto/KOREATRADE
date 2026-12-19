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

type Listener = {
  onChange: (visible: boolean) => void
  once: boolean
}

const listeners = new Map<Element, Listener>()
let sharedObserver: IntersectionObserver | null = null

function getSharedObserver(): IntersectionObserver {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          const listener = listeners.get(entry.target)
          if (!listener) return

          if (entry.isIntersecting) {
            listener.onChange(true)
            if (listener.once) {
              observer.unobserve(entry.target)
              listeners.delete(entry.target)
            }
          } else if (!listener.once) {
            listener.onChange(false)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -12% 0px",
      }
    )
  }

  return sharedObserver
}

const HIDDEN_CLASSES: Record<RevealDirection, string> = {
  left: "-translate-x-12 opacity-0",
  right: "translate-x-12 opacity-0",
  fade: "translate-y-6 opacity-0",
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

    const observer = getSharedObserver()
    listeners.set(el, { onChange: setIsVisible, once })
    observer.observe(el)

    return () => {
      observer.unobserve(el)
      listeners.delete(el)
    }
  }, [once])

  return (
    <div
      ref={ref}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={`transition-[opacity,transform,translate] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isVisible
          ? "translate-x-0 translate-y-0 opacity-100"
          : HIDDEN_CLASSES[direction]
      } ${className}`}
    >
      {children}
    </div>
  )
}