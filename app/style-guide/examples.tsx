import Image from "next/image";
import { TopicSelect } from "../../components/topic-select";
import { JubileeEmblem } from "../../components/jubilee-emblem";
import { ConferenceLinks } from "../../components/conference-links";
import { HeroVideo } from "../../components/hero-video";
import { motion } from "../theme";

export function Actions() {
  return (
    <section id="controls">
      <h2>Buttons & links</h2>
      <div className="action-panel">
        <a className="button" href="#forms">Explore forms <span aria-hidden="true">↓</span></a>
        <a className="button button-outline" href="#layout">View grid</a>
        <a className="text-link" href="#type">Type scale</a>
        <button type="button" className="button" disabled>Unavailable</button>
      </div>
      <div className="action-panel dark">
        <a className="button button-gold" href="#media">View film <span aria-hidden="true">↓</span></a>
        <a href="#identity">Logo placement</a>
      </div>
      <p className="guide-note">Buttons have a minimum height of 48 px. Tab through the examples to see the focus ring on each surface.</p>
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
      <h2>Messages & disclosures</h2>
      <div className="notices">
        <p className="notice success"><strong>Ready.</strong> All required fields are complete.</p>
        <p className="notice warning"><strong>Review needed.</strong> Check your details before continuing.</p>
        <p className="notice error"><strong>Email missing.</strong> Enter an address to receive a reply.</p>
      </div>
      <h3>Expandable answers</h3>
      <details className="disclosure">
        <summary>Where should the conference mark appear?</summary>
        <p>Place it at the start of the header. The <a className="text-link" href="#identity">logo examples</a> show its relationship to the partner group.</p>
      </details>
      <details className="disclosure">
        <summary>When should I use a gold button?</summary>
        <p>Reserve it for the primary action on a dark surface, with midnight text for contrast.</p>
      </details>
    </section>
  );
}

export function Media() {
  return (
    <section id="media">
      <h2>Imagery & motion</h2>
      <div className="guide-jubilee">
        <JubileeEmblem />
        <div>
          <h4>Jubilee emblem</h4>
          <p>The emblem turns into view once. Move the pointer across it to tilt the face.</p>
        </div>
      </div>
      <HeroVideo autoplay={false} />
      <p className="guide-note">The film starts muted. Use the speaker button to turn sound on or off. Reduced motion and data saving show the poster until you choose to play with sound.</p>
      <div className="media-samples">
        <figure>
          <div className="image-crop">
            <Image src="/assets/agra-sunrise.webp" width={1983} height={793} alt="Taj Mahal over the Yamuna in morning light" unoptimized />
          </div>
          <figcaption>Still image · Keep the dome in frame.</figcaption>
        </figure>
        <figure>
          <div className="image-crop">
            <Image src="/assets/pathology-lab.webp" width={1100} height={733} alt="A pathologist looking through a microscope" unoptimized />
          </div>
          <figcaption>Editorial image · Keep the eyepiece in focus.</figcaption>
        </figure>
      </div>
      <div className="motion-demo">
        <button type="button" className="button button-outline" id="replay">Replay entrance</button>
        <p className="subtitle" id="reveal">Platinum Jubilee</p>
      </div>
      <p className="guide-note motion-normal">Controls change colour over {motion.feedback} ms. The title fades in over {motion.reveal} ms. Reduced motion keeps the title still and makes control changes immediate.</p>
      <p className="guide-note motion-reduced">Reduced motion is on. The title stays still and controls change immediately.</p>
      <h3>Interactive exhibits</h3>
      <p className="guide-note">The Agra postcard gallery uses original gouache-style illustrations. Keep each print in its full landscape frame with a caption below. Visitors can choose a subject, swipe, or use the previous and next controls.</p>
      <p className="guide-note">The homepage microscope loads as it approaches the viewport and turns only on input. Visible highlights crossfade every 7.5 seconds with a slow pan. Keyboard focus and manual navigation stop rotation. Reduced motion starts the slider paused and keeps section entrances still.</p>
      <h3>Delegate navigation</h3>
      <ConferenceLinks prefix="/" />
    </section>
  );
}
