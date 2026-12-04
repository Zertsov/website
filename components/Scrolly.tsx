'use client'
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import { readingLineY } from '@/components/readingLine'

/**
 * Index of the step the reader is on, or `null` for the overview (the static
 * copy of the figure shown on narrow screens, where nothing is sticky).
 */
const ScrollyStepContext = createContext<number | null>(null)

export function useScrollyStep(): number | null {
  return useContext(ScrollyStepContext)
}

type ScrollyProps = {
  /** Rendered once sticky beside the steps (lg+) and once above them (narrow). */
  figure: ReactNode
  children: ReactNode
}

/**
 * Scrollytelling section: prose steps on the left, a sticky figure on the
 * right that follows the step in view. Figures read the step with
 * `useScrollyStep()`. Steps are found by `data-scrolly-step`, in DOM order, so
 * `<Step>` needs no index and works from MDX.
 */
export function Scrolly({ figure, children }: ScrollyProps) {
  const stepsRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const root = stepsRef.current
    if (!root) return
    const steps = Array.from(
      root.querySelectorAll<HTMLElement>('[data-scrolly-step]')
    )
    let frame = 0
    const update = () => {
      frame = 0
      // A step is current once its top passes the reading line.
      const line = readingLineY()
      let current = 0
      steps.forEach((step, i) => {
        if (step.getBoundingClientRect().top <= line) current = i
      })
      steps.forEach((step, i) => {
        step.toggleAttribute('data-active', i === current)
      })
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="vz-scrolly">
      <div className="mb-8 lg:hidden">
        <ScrollyStepContext value={null}>{figure}</ScrollyStepContext>
      </div>
      <div className="lg:grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-10">
        <div ref={stepsRef} className="vz-scrolly-steps">
          {children}
        </div>
        <div className="hidden lg:block">
          <div className="sticky top-24">
            <ScrollyStepContext value={active}>{figure}</ScrollyStepContext>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Step({ children }: { children: ReactNode }) {
  return (
    <div data-scrolly-step className="vz-scrolly-step">
      {children}
    </div>
  )
}
