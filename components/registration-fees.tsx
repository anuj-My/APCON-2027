import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FeePicker } from "./fee-picker";
import { GstNote } from "./fee-table";
import { SectionHeading } from "./section-heading";

/** Homepage fees, one category at a time. The full table is on /registration. */
export function RegistrationFees() {
  return (
    <section className="section registration" id="registration" tabIndex={-1} aria-labelledby="registration-title">
      <div className="container">
        <SectionHeading id="registration-title" label="Delegate registration" title={<>Registration <span className="gradient-text">fees</span></>} text="Registration opens soon. The early-bird rate runs until 31st March 2027." />
        <FeePicker labelledBy="registration-title" />
        <div className="fee-foot">
          <GstNote />
          <Link className="text-link" href="/registration#fees">See all fees <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="registration-foot" data-reveal="up">
          <p><strong>Plan ahead.</strong> Choose your category now and tell the organizers you are coming.</p>
          <Link className="button button-gradient" href="/registration">Plan your registration <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
