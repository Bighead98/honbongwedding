import type { CSSProperties } from "react";

const petals = [
  { left: 5, top: 13, size: 15, duration: 8, delay: -1.5, drift: 20, turn: 240 },
  { left: 17, top: 57, size: 16, duration: 9.5, delay: -6, drift: -16, turn: -220 },
  { left: 28, top: 8, size: 12, duration: 7.5, delay: -3, drift: 22, turn: 280 },
  { left: 77, top: 77, size: 15, duration: 10, delay: -8, drift: -18, turn: -250 },
  { left: 88, top: 42, size: 14, duration: 8.5, delay: -4, drift: 16, turn: 230 },
  { left: 93, top: 54, size: 16, duration: 10.5, delay: -5.5, drift: -22, turn: -300 },
  { left: 8, top: 65, size: 12, duration: 7, delay: -4.5, drift: 18, turn: 260 },
  { left: 81, top: 19, size: 14, duration: 9, delay: -2, drift: -24, turn: -230 },
  { left: 23, top: 83, size: 13, duration: 11, delay: -8.5, drift: -15, turn: 300 },
  { left: 92, top: 89, size: 15, duration: 10, delay: -9.5, drift: -14, turn: -280 },
];

export default function HeroPetals() {
  return (
    <span className="hero-petals" aria-hidden="true">
      {petals.map((petal, index) => (
        <span
          className="hero-petal-track"
          key={index}
          style={{
            "--petal-left": `${petal.left}%`,
            "--petal-top": `${petal.top}%`,
            "--petal-remaining": `${100 - petal.top}%`,
            "--petal-size": `${petal.size}px`,
            "--petal-duration": `${petal.duration}s`,
            "--petal-delay": `${petal.delay}s`,
            "--petal-drift": `${petal.drift}px`,
            "--petal-turn": `${petal.turn}deg`,
          } as CSSProperties}
        >
          <span className="hero-petal" />
        </span>
      ))}
    </span>
  );
}
