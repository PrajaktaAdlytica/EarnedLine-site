import React, { useEffect } from "react";
import "./team.css";

const people = [
  {
    "name": "Trịnh Vĩnh Khang",
    "role": "Finance workflow research",
    "bio": "Studies where an earned amount becomes hard to trace back to the underlying work and approval.",
    "image": "/team-portraits/trinh-vinh-khang.jpg"
  },
  {
    "name": "Tống Yến Chi",
    "role": "Product & records design",
    "bio": "Designs the review record that connects evidence, a human decision, and the next action.",
    "image": "/team-portraits/tong-yen-chi.jpg"
  }
];

export function Team({ standalone = false, showPageLink = false }) {
  const Heading = standalone ? "h1" : "h2";
  useEffect(() => {
    if (!window.location.hash.endsWith("#team")) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById("team")?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="portfolio-team team-earnedline" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Hanoi, Vietnam</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the EarnedLine team</Heading>
          <p>A closer look at earned amounts, payment evidence, and the decisions people make from those records.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {showPageLink && <p className="portfolio-team-page-link"><a href="/team/">View the Team page</a></p>}
        <p className="portfolio-team-note">Illustrative team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
