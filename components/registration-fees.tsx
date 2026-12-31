import { ArrowUpRight } from "lucide-react";
import { organizer } from "./conference";
import { FeePicker } from "./fee-picker";
import { GstNote } from "./fee-table";
import { SectionHeading } from "./section-heading";

/** Homepage fees, one category at a time. */
export function RegistrationFees() {
  return (
    <section className="section registration" id="registration" tabIndex={-1} aria-labelledby="registration-title">
      <div className="container">
        <SectionHeading id="registration-title" label="Delegate registration" title={<>Registration <span className="gradient-text">fees</span></>} text="Registration opens soon. The early-bird rate runs until 31st March 2027." />
        <FeePicker labelledBy="registration-title" />
        <div className="fee-foot">
          <GstNote />
        </div>
        <div className="registration-foot" data-reveal="up">
          <p><strong>Plan ahead.</strong> Choose your category now and tell the organizers you are coming.</p>
          <a className="button button-gradient" href={`mailto:${organizer.email}`}>Ask the secretariat <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
