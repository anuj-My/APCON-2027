import { ArrowUp, Camera, Mail, MapPin, Phone } from "lucide-react";
import { ConferenceMark, PartnerMarks } from "./brand";
import { conference, siteNavigation } from "./conference";

const explore = [
  ["Delegate information", "#delegates"], ["Presenter’s notebook", "#notebook-heading"],
  ["3D microscope", "#microscope"], ["Conference highlights", "#gallery-title"],
  ["Postcards from Agra", "#postcards-heading"], ["Jubilee calendar", "#date-card-heading"],
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-identity">
          <a className="footer-main-mark" href="/#home" aria-label="APCON 2027 home"><ConferenceMark /></a>
          <p>{conference.title}<span>{conference.city}</span></p>
          <div className="footer-partners"><PartnerMarks /></div>
        </div>
        <div className="footer-columns">
          <nav aria-labelledby="footer-conference">
            <h2 id="footer-conference">Conference</h2>
            {siteNavigation(true).map(({ name, href }) => <a key={href} href={href}>{name}</a>)}
          </nav>
          <nav aria-labelledby="footer-explore">
            <h2 id="footer-explore">Explore</h2>
            {explore.map(([name, href]) => <a key={href} href={"/" + href}>{name}</a>)}
          </nav>
          <div>
            <h2>Secretariat</h2>
            <p className="footer-note">Sample contact details</p>
            <address>
              <span><MapPin /> Conference House, Example Road,<br />Agra, Uttar Pradesh</span>
              <span><Mail /> secretariat@example.org</span>
              <span><Phone /> +91 00000 00000</span>
            </address>
            <div className="footer-socials" role="group" aria-label="Social profile placeholders">
              <span role="img" aria-label="Facebook preview">f</span>
              <span role="img" aria-label="Instagram preview"><Camera size={18} /></span>
              <span role="img" aria-label="LinkedIn preview">in</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <small>© 2027 APCON. All rights reserved.</small>
          <div className="footer-legal"><span>Privacy policy</span><span>Terms of use</span></div>
          <a href="#site-top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
