"use client";

import * as Select from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const topics = [
  ["general", "General enquiry"],
  ["programme", "Scientific programme"],
  ["abstracts", "Abstract submission"],
  ["registration", "Registration"],
  ["travel", "Travel to Agra"],
  ["accommodation", "Accommodation"],
  ["sponsorship", "Sponsorship"],
];

export function TopicSelect() {
  const [value, setValue] = useState("general");
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const form = trigger.current?.form;
    const reset = () => setValue("general");
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, []);

  return (
    <Select.Root name="topic" value={value} onValueChange={setValue}>
      <Select.Trigger ref={trigger} id="topic" className="control select-trigger">
        <Select.Value>{topics.find(([key]) => key === value)?.[1]}</Select.Value>
        <Select.Icon asChild><ChevronDown size={18} aria-hidden="true" /></Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content className="select-list" position="popper" sideOffset={6} collisionPadding={12} data-lenis-prevent="">
          <Select.Viewport>
            {topics.map(([key, label]) => (
              <Select.Item className="select-option" key={key} value={key}>
                <Select.ItemText>{label}</Select.ItemText>
                <Select.ItemIndicator><Check size={18} aria-hidden="true" /></Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
