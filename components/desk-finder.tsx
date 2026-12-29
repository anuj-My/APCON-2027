"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Choices } from "./choices";
import { deskQuestions } from "./page-content";

export function DeskFinder() {
  const [question, setQuestion] = useState(deskQuestions[0].question);
  const { desk, answer, href, link } = deskQuestions.find(item => item.question === question)!;
  return (
    <div className="finder">
      <Choices legend="Choose a question" hideLegend name="desk" options={deskQuestions.map(item => item.question)} value={question} onChange={setQuestion} />
      <div className="finder-answer" aria-live="polite">
        <div key={desk} className="swap">
          <h3>{desk}</h3>
          <p>{answer}</p>
          <Link className="button button-gold" href={href}>{link} <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </div>
  );
}
