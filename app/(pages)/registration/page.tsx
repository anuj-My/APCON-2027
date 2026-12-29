import type { Metadata } from "next";
import { registrationWindows } from "../../../components/conference";
import { registrationQuestions, registrationSteps } from "../../../components/page-content";
import { NextPages, PageBanner, Questions, Steps } from "../../../components/page-shell";
import { PassPlanner } from "../../../components/pass-planner";
import { SectionHeading } from "../../../components/section-heading";

export const metadata: Metadata = { title: "Registration | APCON 2027", description: "Delegate categories, registration windows and a pass planner for APCON 2027 in Agra." };

export default function RegistrationPage() {
  return (
    <>
      <PageBanner page="Registration" title="Registration" lead="Registration opens soon. Plan your delegate pass now and tell us you are coming." image="tour-taj-mahal.webp"
        facts={[["Status", "Opens soon"], ["Fees", "To be announced"], ["Conference", "1–5 December 2027"]]}>
        <a className="button button-gold" href="#pass">Plan my pass</a>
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

      <section className="section wash-flip" aria-labelledby="windows-title">
        <div className="container">
          <SectionHeading id="windows-title" label="Registration windows" title="Register early, pay less" text="Three windows are planned. Dates and fees will be published together." />
          <div className="tiers" data-stagger="">
            {registrationWindows.map(({ name, period, note, featured }) => (
              <article key={name} className={`tier card${featured ? " tier-featured" : ""}`} data-tilt="">
                <h3>{name}</h3><p className="tier-period">{period}</p><p className="tier-price">Fee <span>TBA</span></p><p>{note}</p>
              </article>
            ))}
          </div>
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
