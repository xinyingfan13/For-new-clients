"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

const SCRAMBLE_CHARS = "abcdefghijklmnopqrstuvwxyz";
const SLOT_EASE = "ease-in-out";
const SLOT_MS = 3400;

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article" | "li" | "p" | "h2" | "h3";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <Tag
      ref={ref as never}
      className={`reveal ${visible ? "in" : ""} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

export function RevealText({
  text,
  delay = 0,
  className = "",
}: {
  text: string;
  delay?: number;
  className?: string;
}) {
  const reduced = usePrefersReducedMotion();
  const words = text.trim().split(/\s+/);

  return (
    <span className={`reveal_text ${className}`.trim()}>
      <span className="sr_only">{text}</span>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className={reduced ? "reveal_word in" : "reveal_word"}
          style={{ animationDelay: `${delay + index * 0.11}s` }}
          aria-hidden="true"
        >
          {word}
          {index < words.length - 1 ? "\u00a0" : ""}
        </span>
      ))}
    </span>
  );
}

function SlotChar({
  char,
  trigger,
  delay,
}: {
  char: string;
  trigger: number;
  delay: number;
}) {
  const reduced = usePrefersReducedMotion();
  const measureRef = useRef<HTMLSpanElement>(null);
  const currentRef = useRef(char);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [strip, setStrip] = useState([char === " " ? "\u00a0" : char]);
  const [offset, setOffset] = useState(0);
  const [rolling, setRolling] = useState(false);

  useLayoutEffect(() => {
    const node = measureRef.current;
    if (!node) return;
    const box = node.getBoundingClientRect();
    setWidth(box.width);
    setHeight(box.height);
  }, [char]);

  useEffect(() => {
    if (trigger === 0 || reduced) {
      currentRef.current = char;
      setStrip([char === " " ? "\u00a0" : char]);
      setOffset(0);
      setRolling(false);
      return;
    }

    const startTimer = window.setTimeout(() => {
      const target = char === " " ? "\u00a0" : char;
      const from = currentRef.current === " " ? "\u00a0" : currentRef.current;
      const next = [
        from,
        ...Array.from(
          { length: 9 },
          () => SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)],
        ),
        target,
      ];
      setStrip(next);
      setRolling(false);
      setOffset(0);
      window.requestAnimationFrame(() => {
        setRolling(true);
        setOffset(next.length - 1);
      });
    }, delay);

    const settleTimer = window.setTimeout(() => {
      currentRef.current = char;
      setStrip([char === " " ? "\u00a0" : char]);
      setOffset(0);
      setRolling(false);
    }, delay + SLOT_MS);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(settleTimer);
    };
  }, [char, delay, reduced, trigger]);

  const display = char === " " ? "\u00a0" : char;

  return (
    <span
      className="slot"
      style={{
        width: width ? `${width}px` : undefined,
        height: height ? `${height}px` : undefined,
      }}
    >
      <span ref={measureRef} className="slot_measure">
        {display}
      </span>
      <span
        className="slot_strip"
        style={{
          transform: `translateY(-${offset * (height || 0)}px)`,
          transition: rolling ? `transform ${SLOT_MS / 1000}s ${SLOT_EASE}` : "none",
        }}
      >
        {strip.map((item, index) => (
          <span key={`${item}-${index}`} className="slot_glyph">
            {item}
          </span>
        ))}
      </span>
    </span>
  );
}

export function ScrambleWord({
  words,
  delay = 0.35,
  hold = 4200,
}: {
  words: string[];
  delay?: number;
  hold?: number;
}) {
  const reduced = usePrefersReducedMotion();
  const maxLen = Math.max(...words.map((word) => word.length));
  const [index, setIndex] = useState(0);
  const [tick, setTick] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setTimeout(() => setReady(true), delay * 1000 + 700);
    return () => window.clearTimeout(timer);
  }, [delay, reduced]);

  useEffect(() => {
    if (!ready || reduced || words.length < 2) return;

    const roll = (maxLen - 1) * 220 + SLOT_MS;
    let timer = window.setTimeout(function cycle() {
      setIndex((current) => (current + 1) % words.length);
      setTick((current) => current + 1);
      timer = window.setTimeout(cycle, roll + hold);
    }, hold);

    return () => window.clearTimeout(timer);
  }, [hold, maxLen, ready, reduced, words]);

  const current = words[index].padEnd(maxLen, " ");

  return (
    <span className="scramble" aria-label={words[index]}>
      {reduced
        ? words[index]
        : current.split("").map((char, charIndex) => (
            <SlotChar
              key={charIndex}
              char={char}
              trigger={tick}
              delay={charIndex * 220}
            />
          ))}
    </span>
  );
}

export function HeroPeriod() {
  const reduced = usePrefersReducedMotion();

  return (
    <span className="hero_period" aria-hidden="true">
      <span className={reduced ? "hero_period_dot in" : "hero_period_dot"} />
    </span>
  );
}

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="scroll_progress"
      style={{ transform: `scaleX(${progress})` }}
    />
  );
}
