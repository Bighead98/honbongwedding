import type { CSSProperties } from "react";

const petals = [
  { left: 5, size: 13, duration: 12, delay: -2, drift: 20, turn: 240 },
  { left: 17, size: 15, duration: 13.5, delay: -9, drift: -16, turn: -220 },
  { left: 28, size: 11, duration: 11, delay: -4, drift: 22, turn: 280 },
  { left: 77, size: 14, duration: 14, delay: -11, drift: -18, turn: -250 },
  { left: 88, size: 12, duration: 12.5, delay: -6, drift: 16, turn: 230 },
  { left: 96, size: 16, duration: 15, delay: -8, drift: -22, turn: -300 },
  { left: 8, size: 11, duration: 10.5, delay: -7, drift: 18, turn: 260 },
  { left: 81, size: 14, duration: 13, delay: -3, drift: -24, turn: -230 },
  { left: 23, size: 12, duration: 15.5, delay: -12, drift: -15, turn: 300 },
  { left: 92, size: 13, duration: 14.5, delay: -14, drift: 20, turn: -280 },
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
