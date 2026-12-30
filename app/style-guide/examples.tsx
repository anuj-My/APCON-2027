import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { TopicSelect } from "../../components/topic-select";
import { JubileeMedallion } from "../../components/jubilee-medallion";
import { HeroVideo } from "../../components/hero-video";
import { Countdown } from "../../components/countdown";
import { ModeToggle } from "../../components/theme-controls";
import { conference } from "../../components/conference";
import { ArchPortrait } from "../../components/arch-portrait";
import { motion } from "../theme";

export function Actions() {
  return (
    <section id="controls">
      <h2>Buttons and controls</h2>
      <div className="action-panel">
        <a className="button button-gradient" href="#forms">Register <ArrowUpRight size={18} aria-hidden="true" /></a>
        <a className="button button-gold" href="#forms">Register</a>
        <a className="button" href="#layout">Solid</a>
        <a className="button button-outline" href="#type">Outline</a>
        <button type="button" className="button" disabled>Unavailable</button>
        <ModeToggle />
        <span className="chip">Chip</span>
        <span className="chip chip-brand">Blue chip</span>
      </div>
      <div className="action-panel guide-band">
        <a className="button button-white" href="#media">Add to calendar</a>
        <a className="button button-glass" href="#identity">Contact the secretariat</a>
      </div>
      <p className="guide-note">Gold marks the main visitor action: Register and Add to calendar. Use the gradient button once per section. On blue bands use the white button, with the glass button second.</p>
      <h3>Choices</h3>
      <fieldset className="choices"><legend className="visually-hidden">Sample choices</legend><div>
        {["Learning", "Lectures", "Research"].map((name, index) => (
          <label className="pill" key={name}><input type="radio" name="guide-choice" defaultChecked={index === 0} /><span>{name}</span></label>
        ))}
      </div></fieldset>
      <p className="guide-note">Inner pages use these native radio and checkbox pills to drive their planners. Results update beside them.</p>
      <h3>Page banner arch</h3>
      <div style={{ width: 200 }}><ArchPortrait photo="/assets/agra/agra-fort-print.webp" sizes="200px" /></div>
      <p className="guide-note">Every inner page opens with one photograph in this arch. The gold outline draws in as the page loads.</p>
      <h3>Cards</h3>
      <div className="surface-grid">
        <article className="card surface-demo"><h4>Card</h4><p>Programme, registration and institutions.</p></article>
        <article className="card card-gradient surface-demo"><h4>Gradient border</h4><p>For a message or a featured item.</p></article>
        <article className="surface-demo surface-action"><h4>Blue fill</h4><p>The lead item in a group.</p></article>
      </div>
    </section>
  );
}

export function Fields() {
  return (
    <section id="forms">
      <h2>Form controls</h2>
      <p className="guide-note" id="form-hint">Try a sample enquiry. Check the fields to preview validation. Entries stay on this page.</p>
      <form className="sample-form" aria-describedby="form-hint" noValidate>
        <div className="field">
          <label htmlFor="name">Full name</label>
          <input id="name" className="control" placeholder="Your name" autoComplete="off" required aria-describedby="name-error" />
          <small className="error" id="name-error" hidden>Enter your name.</small>
        </div>
        <div className="field">
          <label htmlFor="email">Email address</label>
          <input type="email" id="email" className="control" placeholder="name@example.org" autoComplete="off" required aria-describedby="email-error" />
          <small className="error" id="email-error" hidden>Enter a valid email address.</small>
        </div>
        <div className="field">
          <label htmlFor="topic">Enquiry topic</label>
          <TopicSelect />
        </div>
        <div className="field">
          <label htmlFor="event">Conference</label>
          <input id="event" className="control" defaultValue="APCON 2027" disabled />
        </div>
        <fieldset className="wide">
          <legend>Attending as</legend>
          <div className="choices">
            <label className="choice"><input type="radio" name="role" value="delegate" defaultChecked /> Delegate</label>
            <label className="choice"><input type="radio" name="role" value="speaker" /> Speaker</label>
            <label className="choice"><input type="radio" name="role" value="other" /> Other</label>
          </div>
        </fieldset>
        <div className="field wide">
          <label htmlFor="message">Message (optional)</label>
          <textarea id="message" className="control" rows={3} maxLength={500} aria-describedby="message-count" />
          <small id="message-count">0 / 500 characters</small>
        </div>
        <label className="choice wide"><input type="checkbox" /> Send me a copy of my enquiry</label>
        <div className="actions wide">
          <button type="submit" className="button">Check fields</button>
          <button type="reset" className="button button-outline">Reset</button>
        </div>
        <p role="status" id="form-result" className="wide" />
      </form>
    </section>
  );
}

export function Patterns() {
  return (
    <section id="feedback">
      <h2>Messages and disclosures</h2>
      <div className="notices">
        <p className="notice success"><strong>Ready.</strong> All required fields are complete.</p>
        <p className="notice warning"><strong>Review needed.</strong> Check your details before continuing.</p>
        <p className="notice error"><strong>Email missing.</strong> Enter an address to receive a reply.</p>
      </div>
      <h3>Expandable answers</h3>
      <details className="disclosure">
        <summary>Where should the conference mark appear?</summary>
        <p>At the start of the header, on white. The <a className="text-link" href="#identity">logo examples</a> show the partner group.</p>
      </details>
      <details className="disclosure">
        <summary>When should I use a white button?</summary>
        <p>For the main action on a blue band. Its text stays blue.</p>
      </details>
    </section>
  );
}

const reveals = ["up", "left", "right", "zoom", "blur", "mask"];

export function Motion() {
  return (
    <section id="motion">
      <div className="chapter-heading">
        <h2>Motion</h2>
        <button type="button" className="button button-outline" id="replay">Replay reveals</button>
      </div>
      <p className="guide-note motion-normal">Sections reveal once as they scroll into view, over {motion.reveal} ms with a soft ease-out. Cards scale up one by one, 140 ms apart, as each comes into view. Text rows follow each other by 90 ms. Controls respond in {motion.feedback} ms.</p>
      <p className="guide-note motion-reduced">Reduced motion is on. Content appears without movement and controls change immediately.</p>
      <div className="reveal-grid">
        {reveals.map(type => (
          <div key={type} className="reveal-demo" data-reveal={type}><code>data-reveal=&quot;{type}&quot;</code></div>
        ))}
      </div>
      <h3>Count-up and countdown</h3>
      <div className="motion-row">
        <div className="count-demo"><span data-count="2000">2,000</span>+<small>Numbers count up once</small></div>
        <Countdown start={conference.startDate} />
      </div>
      <h3>Jubilee medallion</h3>
      <div className="guide-jubilee">
        <JubileeMedallion />
        <div>
          <h4>Built with CSS 3D</h4>
          <p>The medallion turns as the page scrolls and tilts toward the pointer. It uses CSS 3D transforms only, with no WebGL library to download, so it is light on mobile. The back shows the APCON mark. Reduced motion keeps it still.</p>
        </div>
      </div>
    </section>
  );
}

export function Media() {
  return (
    <section id="media">
      <h2>Imagery and film</h2>
      <HeroVideo />
      <p className="guide-note">The hero film fills the screen and stays pinned while a pointed arch opens over it to show the photo carousel. It plays silently without controls, pauses once covered, and shows its poster with reduced motion or data saving. In this copy the mock buttons from the supplied film are painted out. The original file is untouched.</p>
      <div className="media-samples">
        <figure>
          <div className="image-crop"><Image src="/assets/agra/tajmahal.jpeg" width={1600} height={900} alt="The Taj Mahal lit at dusk beside the Yamuna" unoptimized /></div>
          <figcaption>Dusk still · Hero carousel.</figcaption>
        </figure>
        <figure>
          <div className="image-crop"><Image src="/assets/photos/home-histology-slides.webp" width={1536} height={1024} alt="Overlapping glass histology slides" sizes="(max-width: 767px) 100vw, 540px" /></div>
          <figcaption>Welcome section · Histology still life with a portrait crop and mask reveal.</figcaption>
        </figure>
        <figure>
          <div className="image-crop"><Image src="/assets/photos/travel-railway-platform.webp" width={1600} height={800} alt="Blue passenger train beside a sunlit platform" sizes="(max-width: 767px) 100vw, 540px" /></div>
          <figcaption>Travel section · A silent railway loop plays in view. The still serves readers who prefer reduced motion or data saving.</figcaption>
        </figure>
        <figure>
          <div className="image-crop"><Image src="/assets/photos/contact-sandstone-arcade.webp" width={1536} height={1024} alt="Sandstone arches leading to a courtyard garden" sizes="(max-width: 767px) 100vw, 540px" /></div>
          <figcaption>Contact header · Center the garden in the archway across screen sizes.</figcaption>
        </figure>
      </div>
    </section>
  );
}
