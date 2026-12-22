import { ArrowUpRight, BookOpen, FileText, Ticket } from "lucide-react";

const links = [
  { name: "Scientific programme", icon: BookOpen, id: "programme" },
  { name: "Abstract submissions", icon: FileText, id: "abstracts" },
  { name: "Registration", icon: Ticket, id: "registration" },
];

export function ConferenceLinks({ prefix = "" }: { prefix?: string }) {
  return (
    <nav className="conference-links" aria-label="Delegate information">
      {links.map(({ name, icon: Icon, id }) => (
        <a href={`${prefix}#${id}`} key={id}>
          <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
          <span>{name}</span>
          <ArrowUpRight size={19} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
