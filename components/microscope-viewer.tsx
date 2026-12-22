"use client";

import { useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { microscopeView } from "./microscope-model";

const initialAngle = -32;

export function MicroscopeViewer() {
  const [angle, setAngle] = useState(initialAngle);
  const drag = useRef<{ x: number; angle: number } | null>(null);
  return (
    <div className="microscope-viewer">
      <svg className="scope-model" viewBox="0 0 360 340" role="img" aria-label="Rotatable three-dimensional brass and enamel microscope"
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          drag.current = { x: event.clientX, angle };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={event => {
          if (!drag.current || !event.isPrimary) return;
          const next = drag.current.angle + Math.round(event.clientX - drag.current.x);
          setAngle(((next + 180) % 360 + 360) % 360 - 180);
        }}
        onLostPointerCapture={() => { drag.current = null; }}>
        <ellipse cx="180" cy="307" rx="91" ry="14" fill="#213747" opacity=".12" />
        {microscopeView(angle).map(face => <polygon key={face.id} points={face.points} fill={face.fill} stroke={face.fill} strokeWidth=".45" />)}
      </svg>
      <div className="scope-controls">
        <label htmlFor="scope-angle">Rotate view</label>
        <input id="scope-angle" type="range" min="-180" max="180" value={angle} aria-valuetext={angle + " degrees"} onChange={event => setAngle(Number(event.target.value))} />
        <button type="button" aria-label="Reset microscope view" onClick={() => setAngle(initialAngle)}><RotateCcw size={18} /></button>
      </div>
    </div>
  );
}
