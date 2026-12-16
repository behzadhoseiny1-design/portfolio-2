"use client";

import { useReducedMotion } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

type TrailItem = {
  id: number;
  x: number;
  y: number;
  rotation: number;
  content: ReactNode;
};

type ImageTrailProps = {
  children: ReactNode;
  items: ReactNode[];
  className?: string;
};

export default function ImageTrail({ children, items, className }: ImageTrailProps) {
  const [trail, setTrail] = useState<TrailItem[]>([]);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const nextId = useRef(0);
  const timers = useRef(new Set<ReturnType<typeof setTimeout>>());
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const pendingTimers = timers.current;

    return () => {
      pendingTimers.forEach(clearTimeout);
      pendingTimers.clear();
    };
  }, []);

  function addTrailItem(event: PointerEvent<HTMLDivElement>) {
    if (
      reduceMotion ||
      event.pointerType === "touch" ||
      window.matchMedia("(max-width: 760px), (hover: none)").matches ||
      items.length === 0
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const cardWidth = Math.min(340, bounds.width * 0.76);
    const cardHeight = cardWidth / 1.4;
    const horizontalInset = Math.min(cardWidth / 2 + 20, bounds.width / 2);
    const verticalInset = Math.min(cardHeight / 2 + 20, bounds.height / 2);
    const point = {
      x: Math.max(horizontalInset, Math.min(event.clientX - bounds.left, bounds.width - horizontalInset)),
      y: Math.max(verticalInset, Math.min(event.clientY - bounds.top, bounds.height - verticalInset)),
    };
    const previous = lastPoint.current;

    if (previous && Math.hypot(point.x - previous.x, point.y - previous.y) < 58) return;

    lastPoint.current = point;
    const id = nextId.current++;
    const item = {
      id,
      ...point,
      rotation: ((id % 5) - 2) * 3,
      content: items[id % items.length],
    };

    setTrail((current) => [...current.slice(-7), item]);
    const timer = setTimeout(() => {
      setTrail((current) => current.filter((entry) => entry.id !== id));
      timers.current.delete(timer);
    }, 900);
    timers.current.add(timer);
  }

  return (
    <div
      className={`absolute inset-0 z-[1] overflow-hidden${className ? ` ${className}` : ""}`}
      onPointerEnter={() => {
        lastPoint.current = null;
      }}
      onPointerLeave={() => {
        lastPoint.current = null;
      }}
      onPointerMove={addTrailItem}
    >
      <div className="relative z-10 grid place-items-center">{children}</div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 max-[760px]:hidden [@media(hover:none)]:hidden"
      >
        {trail.map((item) => (
          <div
            className="absolute grid w-[clamp(125px,22vw,190px)] aspect-[1.35] -translate-x-1/2 -translate-y-1/2 place-items-center overflow-hidden rounded-md border-4 border-white shadow-none animate-[portfolio-image-trail_900ms_cubic-bezier(.2,.75,.25,1)_both]"
            key={item.id}
            style={{ left: item.x, top: item.y, rotate: `${item.rotation}deg` }}
          >
            {item.content}
          </div>
        ))}
      </div>
    </div>
  );
}
