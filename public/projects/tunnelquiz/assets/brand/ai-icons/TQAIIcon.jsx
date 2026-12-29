import React, { useId } from "react";
import { TQ_AI_ICONS, TRANSFORM, AURORA, AURORA_LIGHT } from "./tq-ai-icons.js";

// <TQAIIcon name="ai-magic" size={20} variant="aurora" | "aurora-light" | "mono" />
export function TQAIIcon({ name, size = 24, variant = "aurora", title, ...rest }) {
  const id = useId().replace(/:/g, "");
  const d = TQ_AI_ICONS[name];
  if (!d) return null;
  const stops = variant === "aurora-light" ? AURORA_LIGHT : AURORA;
  const fill = variant === "mono" ? "currentColor" : `url(#tq-${id})`;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} {...rest}>
      {title ? <title>{title}</title> : null}
      {variant !== "mono" && (
        <defs>
          <linearGradient id={`tq-${id}`} x1="0" y1="1000" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
            {stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
          </linearGradient>
        </defs>
      )}
      <path transform={TRANSFORM} fill={fill} d={d} />
    </svg>
  );
}
