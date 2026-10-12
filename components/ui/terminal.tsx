"use client"

import * as React from "react"
import {
  Children,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  isValidElement,
  Fragment,
  type ComponentType,
  type RefAttributes,
} from "react"
import {
  motion,
  useInView,
  type DOMMotionComponents,
  type HTMLMotionProps,
  type MotionProps,
} from "motion/react"

import { cn } from "@/styles/utils"
import { CopyButton } from "@/components/copy-button"
import { HugeiconsIcon } from "@hugeicons/react"
import { RotateRight01Icon } from "@hugeicons/core-free-icons"

interface SequenceContextValue {
  completeItem: (index: number) => void
  activeIndex: number
  sequenceStarted: boolean
}

const SequenceContext = createContext<SequenceContextValue | null>(null)

const useSequence = () => useContext(SequenceContext)

const ItemIndexContext = createContext<number | null>(null)
const useItemIndex = () => useContext(ItemIndexContext)

const motionElements = {
  article: motion.article,
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
  h5: motion.h5,
  h6: motion.h6,
  li: motion.li,
  p: motion.p,
  section: motion.section,
  span: motion.span,
} as const

type MotionElementType = Extract<
  keyof DOMMotionComponents,
  keyof typeof motionElements
>
type TerminalTypingMotionComponent = ComponentType<
  Omit<HTMLMotionProps<"span">, "ref"> & RefAttributes<HTMLElement>
>

export interface AnimatedSpanProps extends MotionProps {
  children: React.ReactNode
  delay?: number
  className?: string
  startOnView?: boolean
}

export const AnimatedSpan = ({
  children,
  delay = 0,
  className,
  startOnView = false,
  ...props
}: AnimatedSpanProps) => {
  const elementRef = useRef<HTMLDivElement | null>(null)
  const isInView = useInView(elementRef as React.RefObject<Element>, {
    amount: 0.2,
    once: true,
  })

  const sequence = useSequence()
  const itemIndex = useItemIndex()
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    if (!sequence || itemIndex === null) return
    if (!sequence.sequenceStarted) return
    if (hasStarted) return
    if (sequence.activeIndex === itemIndex) {
      if (delay > 0) {
        const timer = setTimeout(() => setHasStarted(true), delay)
        return () => clearTimeout(timer)
      } else {
        setHasStarted(true)
      }
    }
  }, [sequence, hasStarted, itemIndex, delay])

  const shouldAnimate = sequence ? hasStarted : startOnView ? isInView : true

  return (
    <motion.div
      ref={elementRef}
      initial={{ opacity: 0, y: -4 }}
      animate={shouldAnimate ? { opacity: 1, y: 0 } : { opacity: 0, y: -4 }}
      transition={{ duration: 0.25 }}
      className={cn("grid text-sm font-normal tracking-tight font-mono", className)}
      onAnimationComplete={() => {
        if (!sequence) return
        if (itemIndex === null) return
        if (!hasStarted && sequence) return
        sequence.completeItem(itemIndex)
      }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export interface TypingAnimationProps extends Omit<MotionProps, "children"> {
  children: string
  className?: string
  duration?: number
  delay?: number
  as?: MotionElementType
  startOnView?: boolean
  showCursor?: boolean
  prefix?: React.ReactNode
}

export const TypingAnimation = ({
  children,
  className,
  duration = 50,
  delay = 0,
  as: Component = "span",
  startOnView = true,
  showCursor = true,
  prefix,
  ...props
}: TypingAnimationProps) => {
  if (typeof children !== "string") {
    throw new Error("TypingAnimation: children must be a string. Received:")
  }

  const MotionComponent = motionElements[
    Component
  ] as TerminalTypingMotionComponent

  const [displayedText, setDisplayedText] = useState<string>("")
  const [started, setStarted] = useState(false)
  const elementRef = useRef<HTMLElement | null>(null)
  const isInView = useInView(elementRef as React.RefObject<Element>, {
    amount: 0.2,
    once: true,
  })

  const sequence = useSequence()
  const itemIndex = useItemIndex()
  const hasSequence = sequence !== null
  const sequenceStarted = sequence?.sequenceStarted ?? false
  const sequenceActiveIndex = sequence?.activeIndex ?? null
  const sequenceCompleteItemRef = useRef<
    SequenceContextValue["completeItem"] | null
  >(null)
  const sequenceItemIndexRef = useRef<number | null>(null)

  useEffect(() => {
    sequenceCompleteItemRef.current = sequence?.completeItem ?? null
    sequenceItemIndexRef.current = itemIndex
  }, [sequence?.completeItem, itemIndex])

  useEffect(() => {
    let startTimeout: ReturnType<typeof setTimeout> | null = null

    if (hasSequence && itemIndex !== null) {
      if (sequenceStarted && !started && sequenceActiveIndex === itemIndex) {
        if (delay > 0) {
          startTimeout = setTimeout(() => setStarted(true), delay)
        } else {
          setStarted(true)
        }
      }
    } else if (!startOnView || isInView) {
      startTimeout = setTimeout(() => setStarted(true), delay)
    }

    return () => {
      if (startTimeout !== null) {
        clearTimeout(startTimeout)
      }
    }
  }, [
    delay,
    startOnView,
    isInView,
    started,
    hasSequence,
    sequenceActiveIndex,
    sequenceStarted,
    itemIndex,
  ])

  useEffect(() => {
    let typingEffect: ReturnType<typeof setInterval> | null = null

    if (started) {
      let i = 0
      typingEffect = setInterval(() => {
        if (i < children.length) {
          setDisplayedText(children.substring(0, i + 1))
          i++
        } else {
          if (typingEffect !== null) {
            clearInterval(typingEffect)
          }
          const completeItem = sequenceCompleteItemRef.current
          const currentItemIndex = sequenceItemIndexRef.current
          if (completeItem && currentItemIndex !== null) {
            completeItem(currentItemIndex)
          }
        }
      }, duration)
    }

    return () => {
      if (typingEffect !== null) {
        clearInterval(typingEffect)
      }
    }
  }, [children, duration, started])

  const isActive = hasSequence ? sequenceActiveIndex === itemIndex : true
  const isTyping = isActive && displayedText.length < children.length

  const motionSpan = (
    <MotionComponent
      ref={elementRef}
      className={cn("text-sm font-normal tracking-tight font-mono", className)}
      {...props}
    >
      {displayedText}
      {showCursor && isTyping && (
        <span className="inline-block w-1.5 h-4 ml-0.5 align-middle bg-primary animate-pulse" />
      )}
    </MotionComponent>
  )

  if (prefix) {
    return (
      <div className="flex items-center">
        {prefix}
        {motionSpan}
      </div>
    )
  }

  return motionSpan
}

function flattenChildren(children: React.ReactNode): React.ReactNode[] {
  const result: React.ReactNode[] = []
  Children.forEach(children, (child) => {
    if (child === null || child === undefined || child === false) return
    if (React.isValidElement(child) && child.type === React.Fragment) {
      result.push(
        ...flattenChildren(
          (child.props as { children?: React.ReactNode }).children
        )
      )
    } else {
      result.push(child)
    }
  })
  return result
}

export interface TerminalProps {
  children: React.ReactNode
  className?: string
  sequence?: boolean
  startOnView?: boolean
  title?: string
  copyContent?: string
  onReplay?: () => void
  headerRight?: React.ReactNode
}

export const Terminal = ({
  children,
  className,
  sequence = true,
  startOnView = true,
  title,
  copyContent,
  onReplay,
  headerRight,
}: TerminalProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const isInView = useInView(containerRef as React.RefObject<Element>, {
    amount: "some",
    once: true,
  })

  const [activeIndex, setActiveIndex] = useState(0)
  const sequenceHasStarted = sequence ? !startOnView || isInView : false

  const contextValue = useMemo<SequenceContextValue | null>(() => {
    if (!sequence) return null
    return {
      completeItem: (index: number) => {
        setActiveIndex((current) => (index === current ? current + 1 : current))
      },
      activeIndex,
      sequenceStarted: sequenceHasStarted,
    }
  }, [sequence, activeIndex, sequenceHasStarted])

  const flattenedChildren = useMemo(() => {
    return flattenChildren(children)
  }, [children])

  const wrappedChildren = useMemo(() => {
    if (!sequence) return flattenedChildren
    return flattenedChildren.map((child, index) => (
      <ItemIndexContext.Provider key={index} value={index}>
        {child}
      </ItemIndexContext.Provider>
    ))
  }, [flattenedChildren, sequence])

  const content = (
    <div
      ref={containerRef}
      className={cn(
        "border-border bg-card/75 backdrop-blur-md z-0 w-full max-w-2xl rounded-xl border shadow-xl overflow-hidden font-mono",
        className
      )}
    >
      <div className="border-border bg-muted/40 flex items-center justify-between border-b px-4 py-3">
        <div className="flex flex-row items-center gap-x-2">
          <div className="size-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors"></div>
          <div className="size-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 transition-colors"></div>
          <div className="size-3 rounded-full bg-green-500/80 hover:bg-green-500 transition-colors"></div>
          {title && (
            <span className="text-muted-foreground/80 ml-2 font-mono text-xs select-none">
              {title}
            </span>
          )}
        </div>
        {(headerRight || copyContent || onReplay) && (
          <div className="flex items-center gap-2">
            {headerRight}
            {copyContent && (
              <CopyButton
                content={copyContent}
                className="size-6 text-muted-foreground/70 hover:text-foreground transition-colors"
              />
            )}
            {onReplay && (
              <button
                type="button"
                onClick={onReplay}
                title="Replay animation"
                className="text-muted-foreground/70 hover:text-foreground transition-colors p-1 rounded hover:bg-muted cursor-pointer"
              >
                <HugeiconsIcon icon={RotateRight01Icon} className="size-3.5" />
              </button>
            )}
          </div>
        )}
      </div>
      <pre className="p-4 sm:p-5 font-mono text-sm leading-relaxed overflow-x-auto">
        <code className="grid gap-y-1.5">{wrappedChildren}</code>
      </pre>
    </div>
  )

  if (!sequence) return content

  return (
    <SequenceContext.Provider value={contextValue}>
      {content}
    </SequenceContext.Provider>
  )
}

