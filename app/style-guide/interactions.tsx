"use client";

import { useEffect } from "react";
import { enableGuide } from "./enable-guide";

export function GuideInteractions() {
  useEffect(enableGuide, []);
  return null;
}
