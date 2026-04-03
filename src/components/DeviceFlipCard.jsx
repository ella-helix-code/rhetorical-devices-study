import { useState } from "react";

export default function DeviceFlipCard({ name, definition, example }) {
  const [flipped, setFlipped] = useState(false);

  const toggle = () => setFlipped((f) => !f);

  return (
    <div
      className={`flip-card${flipped ? " flip-card--flipped" : ""}`}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={`${name}. ${flipped ? "Showing definition. Click to show title." : "Click to show definition."}`}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      }}
    >
      <div className="flip-card__inner">
        <div className="flip-card__face flip-card__front">
          <span className="flip-card__title">{name}</span>
          <span className="flip-card__hint">Click to flip</span>
        </div>
        <div className="flip-card__face flip-card__back">
          <p className="flip-card__definition">{definition}</p>
          {example ? (
            <p className="flip-card__example">
              <i>Example: {example}</i>
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
