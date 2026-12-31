import { Fragment } from "react";

/** Raises the ending of ordinal numbers, so "75th" shows a small "th" as on the Jubilee medallion. */
export function Ordinals({ text }: { text: string }) {
  // Odd parts are a last digit with its ending, such as "5th".
  return text.split(/(\d(?:st|nd|rd|th)\b)/).map((part, index) => (
    index % 2 ? <Fragment key={index}>{part[0]}<sup className="ordinal">{part.slice(1)}</sup></Fragment> : part
  ));
}
