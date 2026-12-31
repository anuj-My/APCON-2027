import type { ReactNode } from "react";
import { Ordinals } from "./ordinals";

export function SectionHeading({ label, title, text, id }: { label: string; title: ReactNode; text?: string; id: string }) {
  return (
    <div className="section-heading" data-reveal="up">
      <p className="label"><span><Ordinals text={label} /></span></p>
      <h2 id={id}>{title}</h2>
      {text && <p className="lead"><Ordinals text={text} /></p>}
    </div>
  );
}
