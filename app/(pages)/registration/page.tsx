import type { Metadata } from "next";
import { conference } from "../../../components/conference";
import { registrationQuestions, registrationSteps } from "../../../components/page-content";
import { NextPages, PageBanner, Questions, Steps } from "../../../components/page-shell";
import { PassPlanner } from "../../../components/pass-planner";
import { FeeTable, GstNote } from "../../../components/fee-table";
import { SectionHeading } from "../../../components/section-heading";

export const metadata: Metadata = { title: "Registration | APCON 2027", description: "Registration fees, dates and a pass planner for APCON 2027 in Agra." };

export default function RegistrationPage() {
  return (
    <>
      <PageBanner page="Registration" title="Registration" lead="Registration opens soon. Plan your delegate pass now and tell us you are coming." image="agra/tour-tajmahal.jpeg"
        facts={[["Status", "Opens soon"], ["Early bird", "Until 31st March 2027"], ["Conference", conference.dates]]}>
        <a className="button button-gold" href="#pass">Plan my pass</a>
        <a className="text-link" href="#fees">See the fees</a>
      </PageBanner>

      <section className="section wash" id="pass" aria-labelledby="pass-title">
        <div className="container">
          <SectionHeading id="pass-title" label="Pass planner" title={<>Make it <span className="gradient-text">yours</span></>} text="Add your name, choose a category and watch your pass take shape." />
          <PassPlanner />
        </div>
      </section>

      <section className="section" aria-labelledby="steps-title">
        <div className="container">
          <SectionHeading id="steps-title" label="How it works" title="From plan to badge" />
          <Steps items={registrationSteps} />
        </div>
      </section>

      <section className="section wash-flip" id="fees" aria-labelledby="fees-title">
        <div className="container">
          <SectionHeading id="fees-title" label="Registration fees" title="Register early, pay less" text="Fees rise in four steps, from the early-bird rate to spot registration." />
          <FeeTable labelledBy="fees-title" />
          <GstNote />
        </div>
      </section>

      <section className="section" aria-labelledby="questions-title">
        <div className="container split">
          <SectionHeading id="questions-title" label="Good to know" title="Common questions" />
          <Questions items={registrationQuestions} />
        </div>
      </section>
      <NextPages links={[{ href: "/accommodation", name: "Accommodation", text: "Find a place to stay" }, { href: "/abstracts", name: "Abstract Submission", text: "Present your work" }]} />
    </>
  );
}
