import profilePortrait from "../assets/profile-portrait.jpg";
import { PageHeader } from "../components/PageHeader";
import { ContactList } from "../components/lists/ContactList";
import { creativePortfolioUrl, eventsPortfolioUrl } from "../data/externalPortfolios";

export function ContactPage() {
  return (
    <div className="contentPage">
      <PageHeader
        eyebrow="Contact"
        title="Let’s talk"
        intro="Whether you are designing or building a digital product, or want to discuss a frontend or UX opportunity, I would be happy to talk."
      />

      <figure className="contactPortrait">
        <img src={profilePortrait} alt="Professional portrait" />
        <figcaption>Photo © Allan Kamuran</figcaption>
      </figure>


      <ContactList />
      <p className="otherPortfolioLink">
        Looking for my event coordination work?{" "}
        <a href={eventsPortfolioUrl}>Visit my separate events portfolio.</a>
      </p>
      <p className="otherPortfolioLink">
        Looking for my music work?{" "}
        <a href={creativePortfolioUrl}>Visit my separate creative portfolio.</a>
      </p>
    </div>
  );
}
