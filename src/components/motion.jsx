import { motion, useReducedMotion } from "framer-motion";

// Shared entrance animation for every page, so they all move the same way.
// Pages stagger their pieces with `delay`, in steps of about 0.1s.
const EASE = [0.22, 1, 0.36, 1];

// Rises into place on mount (page headers, above-the-fold content).
export function Rise({ delay = 0, className, children, as = "div", ...rest }) {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.7, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Same motion, but waits until scrolled into view (cards further down a page).
export function Reveal({ delay = 0, className, children, as = "div", ...rest }) {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ delay, duration: 0.7, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// Grey pulsing placeholder block for loading states.
export function Skeleton({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`bg-[#141414] rounded-xl animate-pulse motion-reduce:animate-none ${className}`}
    />
  );
}

// Generic page placeholder shown while a page's code is loading.
// Fades in after a short delay so fast loads don't flash it.
export function PageSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="max-w-5xl mx-auto px-6 py-16 opacity-0 animate-[skeleton-in_0.2s_ease-out_0.15s_forwards]"
    >
      <Skeleton className="h-12 w-2/3 max-w-md" />
      <div className="w-28 h-1.5 bg-[#6E0B12] rounded my-6" />
      <Skeleton className="h-5 w-full max-w-2xl" />
      <Skeleton className="h-5 w-4/5 max-w-xl mt-3" />
      <div className="grid gap-6 mt-10 grid-cols-2 md:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="h-44" />
        ))}
      </div>
    </div>
  );
}
