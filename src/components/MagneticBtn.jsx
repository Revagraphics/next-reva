"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { FaArrowRight } from "react-icons/fa";

gsap.registerPlugin(useGSAP);

const VARIANTS = {
  violet: "[--a:#7c3aed] [--b:#2563eb] [--fill:#c7ff4a] [--ink:#0b0b12] [--text:#fff] [--hover:#0b0b12]",
  sunset: "[--a:#ff5f6d] [--b:#ff9a3c] [--fill:#fff3e0] [--ink:#2a0e0e] [--text:#1d0808] [--hover:#2a0e0e]",
  mint: "[--a:#34e0a1] [--b:#22d3ee] [--fill:#06231d] [--ink:#06231d] [--text:#06231d] [--hover:#8affd0]",
  mono: "[--a:#17171c] [--b:#3a3a46] [--fill:#fff] [--ink:#101014] [--text:#fff] [--hover:#101014]",
};

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

 export default function MagneticBtn({
  text = "Get Started",
  variant = "violet", // violet | sunset | mint | mono
  href,
  onClick,
  disabled = false,
  strength = 0.35,
  type = "button",
  className = "",
  ...rest
}) {
  const wrap = useRef(null);
  const btn = useRef(null);
  const fill = useRef(null);
  const content = useRef(null);
  const tl = useRef(null);
  const move = useRef(null);
  const shine = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(btn);
      const d = reducedMotion() ? 0 : 1;

      gsap.set(fill.current, { xPercent: -50, yPercent: -50, scale: 0 });
      gsap.set(q(".mb-line--hover .mb-char"), { yPercent: 110 });
      gsap.set(q(".mb-arrow--in"), { xPercent: -140 });

      // Periodic glossy sweep
      gsap.set(shine.current, { xPercent: -120 });
      if (d) {
        gsap.to(shine.current, {
          xPercent: 120,
          duration: 1.3,
          ease: "power2.inOut",
          repeat: -1,
          repeatDelay: 2.2,
        });
      }

      // Letters roll + arrow swap, played on hover and reversed on leave
      tl.current = gsap
        .timeline({ paused: true, defaults: { duration: 0.45 * d, ease: "power3.inOut" } })
        .to(q(".mb-line--base .mb-char"), { yPercent: -110, stagger: 0.018 * d }, 0)
        .to(q(".mb-line--hover .mb-char"), { yPercent: 0, stagger: 0.018 * d }, 0)
        .to(q(".mb-arrow--out"), { xPercent: 140 }, 0)
        .to(q(".mb-arrow--in"), { xPercent: 0 }, 0.05 * d)
        .to(q(".mb-icon"), { rotate: -45, backgroundColor: "var(--ink)", color: "#fff" }, 0);

      move.current = [
        gsap.quickTo(btn.current, "x", { duration: 0.6, ease: "power3" }),
        gsap.quickTo(btn.current, "y", { duration: 0.6, ease: "power3" }),
        gsap.quickTo(content.current, "x", { duration: 0.8, ease: "power3" }),
        gsap.quickTo(content.current, "y", { duration: 0.8, ease: "power3" }),
      ];
    },
    { scope: wrap, dependencies: [text], revertOnUpdate: true }
  );

  // Pointer position relative to the button (or its centre for keyboard)
  const point = (e) => {
    if (!btn.current) return null;

    const r = btn.current.getBoundingClientRect();
    const hasPointer =
      Number.isFinite(e?.clientX) &&
      Number.isFinite(e?.clientY) &&
      (e.clientX !== 0 || e.clientY !== 0);

    return hasPointer
      ? { x: e.clientX - r.left, y: e.clientY - r.top, r }
      : { x: r.width / 2, y: r.height / 2, r };
  };

  const enter = (e) => {
    if (disabled || !fill.current) return;

    const result = point(e);
    if (!result) return;

    const { x, y, r } = result;
    const size = Math.hypot(r.width, r.height) * 2.1;

    gsap.set(fill.current, {
      left: x,
      top: y,
      width: size,
      height: size,
      xPercent: -50,
      yPercent: -50,
    });
    gsap.to(fill.current, {
      scale: 1,
      duration: reducedMotion() ? 0 : 0.65,
      ease: "power3.out",
      overwrite: "auto",
    });
    tl.current?.play();
  };


  const leave = (e) => {
    const { x, y } = point(e);
    gsap.to(fill.current, {
      left: x,
      top: y,
      scale: 0,
      duration: reducedMotion() ? 0 : 0.5,
      ease: "power3.out",
      overwrite: "auto",
    });
    tl.current?.reverse();
    press(false);
  };


  const magnet = (e) => {
    if (disabled || e.pointerType !== "mouse" || reducedMotion() || !move.current) return;
    const r = wrap.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    const [bx, by, cx, cy] = move.current;
    bx(dx * strength);
    by(dy * strength);
    cx(dx * strength * 0.4);
    cy(dy * strength * 0.4);
  };


  const release = () => {
    gsap.to([btn.current, content.current], {
      x: 0,
      y: 0,
      duration: 0.9,
      ease: "elastic.out(1, 0.35)",
      overwrite: "auto",
    });
  };


  const press = (down) => {
    if (disabled || reducedMotion()) return;
    gsap.to(btn.current, {
      scale: down ? 0.93 : 1,
      duration: down ? 0.12 : 0.6,
      ease: down ? "power2.out" : "elastic.out(1, 0.4)",
    });
  };

  const burst = (e) => {
    if (disabled || reducedMotion()) return;
    const w = wrap.current.getBoundingClientRect();
    const r = btn.current.getBoundingClientRect();
    const x = (e.clientX || r.left + r.width / 2) - w.left;
    const y = (e.clientY || r.top + r.height / 2) - w.top;

    for (let i = 0; i < 18; i++) {
      const dot = document.createElement("span");
      dot.className = `pointer-events-none absolute z-20 -ml-1 -mt-1 size-2 rounded-full ${
        i % 2 ? "bg-[var(--a)]" : "bg-[var(--b)]"
      }`;
      wrap.current.appendChild(dot);
      const angle = (i / 18) * Math.PI * 2;
      const dist = gsap.utils.random(50, 110);
      gsap.set(dot, { left: x, top: y, scale: gsap.utils.random(0.5, 1.4) });
      gsap.to(dot, {
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        scale: 0,
        duration: gsap.utils.random(0.6, 1),
        ease: "power3.out",
        onComplete: () => dot.remove(),
      });
    }
  };

  const handleClick = (e) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    burst(e);
    onClick?.(e);
  };

  const isExternal = href && /^(https?:|mailto:|tel:)/.test(href);
  const Tag = href ? (isExternal ? "a" : Link) : "button";

  const chars = (line) => (
    <span
      className={`mb-line--${line} flex ${
        line === "hover" ? "absolute inset-0 text-[color:var(--hover)]" : ""
      }`}
    >
      {[...text].map((c, i) => (
        <span className="mb-char inline-block" key={i}>
          {c === " " ? "\u00A0" : c}
        </span>
      ))}
    </span>
  );

  return (
    <span
      ref={wrap}
      className={`relative -m-4 inline-block p-2 ${VARIANTS[variant] ?? VARIANTS.violet} ${className}`}
      onPointerMove={magnet}
      onPointerLeave={release}
    >
      <Tag
        {...rest}
        ref={btn}
        className="relative isolate inline-flex cursor-pointer touch-manipulation overflow-hidden whitespace-nowrap rounded-full border-0 bg-[linear-gradient(120deg,var(--a),var(--b))] py-2.5 pl-7 pr-2.5 text-[1.05rem] font-bold leading-tight text-[color:var(--text)] no-underline shadow-[0_12px_30px_-10px_var(--a),inset_0_1px_0_rgba(255,255,255,0.35)] [-webkit-tap-highlight-color:transparent] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[var(--a)] disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
        href={href}
        type={href ? undefined : type}
        disabled={href ? undefined : disabled}
        aria-disabled={href && disabled ? true : undefined}
        aria-label={text}
        onClick={handleClick}
        onPointerEnter={enter}
        onPointerLeave={leave}
        onPointerDown={() => press(true)}
        onPointerUp={() => press(false)}
        onFocus={(e) => e.target.matches(":focus-visible") && enter()}
        onBlur={() => leave()}
      >
        <span
          ref={fill}
          className="pointer-events-none absolute -z-10 rounded-full bg-[var(--fill)]"
          aria-hidden="true"
        />
        <span
          ref={shine}
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,transparent_40%,rgba(255,255,255,0.45)_50%,transparent_60%)] motion-reduce:hidden"
          aria-hidden="true"
        />
        <span
          ref={content}
          className="pointer-events-none relative z-10 flex items-center gap-4"
          aria-hidden="true"
        >
          <span className="relative block h-[1.4em] overflow-hidden leading-[1.4em]">
            {chars("base")}
            {chars("hover")}
          </span>
          <span className="mb-icon relative size-10 overflow-hidden rounded-full bg-white/95 text-[#101014]">
            <span className="mb-arrow--out absolute inset-0 grid place-items-center">
              <FaArrowRight />
            </span>
            <span className="mb-arrow--in absolute inset-0 grid place-items-center">
              <FaArrowRight />
            </span>
          </span>
        </span>
      </Tag>
    </span>
  );
  
}