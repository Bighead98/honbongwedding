import type { CSSProperties } from "react";

const petals = [
  { left: 8, size: 7, duration: 19, delay: -6, drift: 24, turn: 240 },
  { left: 19, size: 9, duration: 23, delay: -16, drift: -18, turn: -200 },
  { left: 31, size: 6, duration: 21, delay: -3, drift: 30, turn: 300 },
  { left: 43, size: 8, duration: 26, delay: -19, drift: -26, turn: -260 },
  { left: 55, size: 7, duration: 22, delay: -10, drift: 18, turn: 220 },
  { left: 67, size: 10, duration: 25, delay: -5, drift: -22, turn: -320 },
  { left: 79, size: 6, duration: 20, delay: -14, drift: 20, turn: 270 },
  { left: 91, size: 8, duration: 24, delay: -22, drift: -32, turn: -230 },
  { left: 36, size: 7, duration: 28, delay: -12, drift: -16, turn: 340 },
  { left: 73, size: 8, duration: 27, delay: -24, drift: 28, turn: -290 },
];

export default function HeroPetals() {
  return (
    <span className="hero-petals" aria-hidden="true">
      {petals.map((petal, index) => (
        <span
          className="hero-petal"
          key={index}
          style={{
            "--petal-left": `${petal.left}%`,
            "--petal-size": `${petal.size}px`,
            "--petal-duration": `${petal.duration}s`,
            "--petal-delay": `${petal.delay}s`,
            "--petal-drift": `${petal.drift}px`,
            "--petal-turn": `${petal.turn}deg`,
          } as CSSProperties}
        />
      ))}
    </span>
  );
}
