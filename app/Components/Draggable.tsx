"use client";

import { LazyMotion, m } from "framer-motion";
import { createContext, useContext, useRef, type ReactNode, type RefObject } from "react";

const loadFeatures = () => import("./motionFeatures").then((mod) => mod.default);

const ConstraintsContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

// The area that draggable elements stay inside of.
export function DragArea({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <LazyMotion features={loadFeatures} strict>
      <ConstraintsContext.Provider value={ref}>
        <div ref={ref} className={className}>
          {children}
        </div>
      </ConstraintsContext.Provider>
    </LazyMotion>
  );
}

export function Draggable({ className, children }: { className?: string; children: ReactNode }) {
  const constraintsRef = useContext(ConstraintsContext);

  return (
    <m.div
      className={className}
      drag
      dragConstraints={constraintsRef ?? undefined}
      dragTransition={{ bounceStiffness: 100, bounceDamping: 10 }}
    >
      {children}
    </m.div>
  );
}
