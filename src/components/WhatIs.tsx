import type { ReactNode } from "react";

/* Filled icons, drawn for this page. Black on the white icon tile. */
const ICON_PROPS = { width: 24, height: 24, viewBox: "0 0 24 24", "aria-hidden": true } as const;

/** You pick the topics: a pointer making a choice. */
const PickIcon = () => (
  <svg {...ICON_PROPS}>
    <path
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      d="M5.5 3.5 19 10.6l-6.1 1.9-3.2 6.5L5.5 3.5Z"
    />
    <path fill="currentColor" d="m12.6 13.4 1.9-.6 3.3 4.6-1.9 1.4-3.3-5.4Z" />
  </svg>
);

/** No algorithm, no doomscroll: a clock, posts in the order they happened and your time back. */
const TimeIcon = () => (
  <svg {...ICON_PROPS}>
    <circle cx="12" cy="12" r="9.5" fill="currentColor" />
    <path
      d="M12 6.8V12l3.6 2.4"
      fill="none"
      stroke="var(--paper)"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** No real name required: an incognito mask. */
const MaskIcon = () => (
  <svg {...ICON_PROPS}>
    <path
      fill="currentColor"
      d="M2 9.2C2 7.4 3.4 6 5.2 6h13.6C20.6 6 22 7.4 22 9.2v1.6c0 3.4-2.7 6.2-6.1 6.2-1.7 0-3.1-.8-3.9-2.1-.8 1.3-2.2 2.1-3.9 2.1C4.7 17 2 14.2 2 10.8V9.2Z"
    />
    <ellipse cx="7.6" cy="10.8" rx="2.4" ry="1.7" fill="var(--paper)" />
    <ellipse cx="16.4" cy="10.8" rx="2.4" ry="1.7" fill="var(--paper)" />
  </svg>
);

const VALUE_PROPS: { icon: ReactNode; title: string; body: string }[] = [
  {
    icon: <PickIcon />,
    title: "You pick the topics",
    body: "Choose your own Districts and rooms. You decide what you see, not a ranking model tuned to keep you scrolling.",
  },
  {
    icon: <TimeIcon />,
    title: "No algorithm, no doomscroll",
    body: "Posts in the order they happened, in rooms you chose. You come for what you want, then get your time back.",
  },
  {
    icon: <MaskIcon />,
    title: "No real name required",
    body: "No email, no phone, no real name to join. Say what you actually think, without it tied to the offline you.",
  },
];

export function WhatIs() {
  return (
    <section id="what" className="poster-rule">
      <div className="wrap">
        <div className="kick rv">What is Indoxnito</div>
        <h2 className="sec rv">Social media, minus the parts you hate</h2>
        <p className="sec-lead rv">
          An interest-based community where you pick your rooms, read in order, and speak freely. No
          algorithm deciding for you. No identity attached.
        </p>
        <div className="vp-grid">
          {VALUE_PROPS.map(({ icon, title, body }) => (
            <div className="vp rv" key={title}>
              <div className="ic">{icon}</div>
              <h3 className="title">{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
