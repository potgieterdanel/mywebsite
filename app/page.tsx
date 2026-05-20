import type { CSSProperties } from "react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const image = (name: string) => `${basePath}/images/${name}`;

const hobbies = [
  {
    title: "Coffee",
    image: "hobby-coffee.jpg",
    text:
      "I am genuinely in love with the coffee culture in South Africa. I enjoy exploring the various blends and roasts available."
  },
  {
    title: "Canva",
    image: "hobby-canva.jpg",
    text:
      "I have always enjoyed crafting various designs on Canva. While I do not consider myself a social media influencer, I like to experiment with creating videos and designing charming stories."
  },
  {
    title: "Mountain Biking",
    image: "hobby-bike.jpg",
    text:
      "I have recently started mountain biking and currently practicing to start participating in some races."
  }
];

const education = [
  {
    school: "Hoerskool Pretoria-Noord",
    year: "2020",
    detail: "Matriculated",
    note: "",
    logo: "pnhs-logo-tight.png",
    status: ""
  },
  {
    school: "University of Pretoria",
    year: "2026",
    detail: "BCom Honours in Taxation",
    note: "",
    logo: "up-logo-tight.png",
    status: "Current"
  },
  {
    school: "University of Pretoria",
    year: "2021-2024",
    detail: "BCom Financial Sciences",
    note: "",
    logo: "up-logo-tight.png",
    status: ""
  }
];

const experience = [
  {
    role: "Retail Store Manager",
    company: "Hand Picked Leather",
    year: "2023",
    bullets: [
      "Assisted customers and managed daily store responsibilities effectively.",
      "Handled sales transactions and maintained stock awareness.",
      "Provided excellent customer service and support during retail operations."
    ]
  },
  {
    role: "Pet Care Provider",
    company: "Self-employed, Various Clients",
    year: "2021 - Current",
    bullets: [
      "Managed household responsibilities and provided trustworthy service to clients while away.",
      "Cared for pets and maintained household responsibilities efficiently.",
      "Developed strong relationships with clients based on trust and reliability.",
      "Provided consistent service and support tailored to client needs."
    ]
  }
];

const softSkills = [
  "Willingness to learn",
  "Strong work ethic",
  "Time management",
  "Problem-solving",
  "Teamwork",
  "Adaptability",
  "Reliability",
  "Positive attitude",
  "Analytical thinking"
];

const technicalSkills = [
  "Proficient in Canva",
  "Proficient in Microsoft Office Suite",
  "Tax research",
  "Basic financial analysis"
];

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6.5h16v11H4z" />
      <path d="m4.5 7 7.5 6 7.5-6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.2 3.8 10 6.6 8.3 9c1.1 2.2 2.5 3.6 4.7 4.7l2.4-1.7 2.8 2.8-1.1 3.1c-.2.6-.8 1-1.4.9C10 18.2 5.8 14 5.2 8.3c-.1-.6.3-1.2.9-1.4l3.1-1.1Z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s6-5.4 6-11a6 6 0 1 0-12 0c0 5.6 6 11 6 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

function IdIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <path d="M8 10h4M8 14h8" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
    <div className="splash-screen" aria-hidden="true">
      <span>Danél Potgieter</span>
    </div>
    <main className="site-shell">
      <section className="hero page-panel reveal" id="home" aria-label="Introduction">
        <div className="hero-image arch-image float-image">
          <img src={image("portrait-hero.jpg")} alt="Danél Potgieter smiling in a field" />
        </div>
        <div className="hero-copy">
          <p className="hero-kicker">BCom Honours in Taxation</p>
          <h1>Danél Potgieter</h1>
          <p>Tax honours student seeking a SAIT article opportunity</p>
          <div className="hero-actions">
            <a className="button" href="#contact">
              Reach out
            </a>
            <a className="text-link" href="#experience">
              View experience
            </a>
          </div>
        </div>
      </section>

      <section className="about page-panel reveal" id="about" aria-labelledby="about-title">
        <div className="about-copy">
          <p className="label">About Me</p>
          <h2 id="about-title">Driven, reliable and ready to grow</h2>
          <div className="rule" />
          <p>
            I am a motivated BCom Tax Honours student at the University of Pretoria. I am seeking a
            SAIT article opportunity to gain practical experience in South African and international
            taxation while developing professionally within the industry. I am a high-energy,
            reliable and dedicated individual committed to growing into a competent and respected
            tax professional.
          </p>
        </div>
        <div className="about-stack">
          <div className="about-image arch-image">
            <img src={image("portrait-seated.jpg")} alt="Danél Potgieter seated in a sunlit field" />
          </div>
          <blockquote>
            <span>The secret to making progress is to start</span>
          </blockquote>
        </div>
      </section>

      <section className="hobbies page-panel reveal" id="hobbies" aria-labelledby="hobbies-title">
        <h2 id="hobbies-title">Hobbies and Passions</h2>
        <div className="hobby-grid">
          {hobbies.map((hobby) => (
            <article className="hobby" key={hobby.title}>
              <div className="mini-arch">
                <img src={image(hobby.image)} alt="" />
              </div>
              <h3>{hobby.title}</h3>
              <p>{hobby.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-strip page-panel reveal" aria-label="Contact summary">
        <a href="mailto:potgieterdanel09@gmail.com">
          <MailIcon />
          <span>potgieterdanel09@gmail.com</span>
        </a>
        <a href="tel:+27828475632">
          <PhoneIcon />
          <span>082 847 5632</span>
        </a>
        <span>
          <PinIcon />
          <span>Pretoria</span>
        </span>
        <span>
          <IdIcon />
          <span>SAIT ID: APP-20260518-3A4B5FA8</span>
        </span>
      </section>

      <section className="education page-panel reveal" id="education" aria-labelledby="education-title">
        <div className="section-heading centered">
          <p className="label">Education</p>
          <h2 id="education-title">Education</h2>
        </div>
        <div className="education-grid">
          {education.map((item) => (
            <article className="education-item" key={`${item.school}-${item.year}`}>
              {item.status ? <p className="status">{item.status}</p> : <p className="status empty">&nbsp;</p>}
              <div className="logo-frame">
                <img src={image(item.logo)} alt="" />
              </div>
              <h3>{item.school}</h3>
              <p className="year">{item.year}</p>
              <p>{item.detail}</p>
              {item.note ? <p className="note">{item.note}</p> : null}
            </article>
          ))}
        </div>
      </section>

      <section className="experience page-panel reveal" id="experience" aria-labelledby="experience-title">
        <div className="section-heading">
          <p className="label">Experience</p>
          <h2 id="experience-title">Practical Responsibility</h2>
        </div>
        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-card lift-card" key={item.role}>
              <time>{item.year}</time>
              <div>
                <h3>{item.role}</h3>
                <p className="place">{item.company}</p>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="skills page-panel reveal" id="skills" aria-labelledby="skills-title">
        <div className="skills-heading">
          <p className="label">Skills</p>
          <h2 id="skills-title">What I Bring</h2>
        </div>
        <div className="rule full" />
        <div className="skills-grid">
          <article>
            <h3>Professional Strengths</h3>
            <div className="chip-grid">
              {softSkills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
          <article>
            <h3>Technical Skills</h3>
            <div className="skill-bars">
              {technicalSkills.map((skill, index) => (
                <div className="skill" key={skill}>
                  <p>{skill}</p>
                  <div className="meter" style={{ "--level": `${92 - index * 8}%` } as CSSProperties}>
                    <span />
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="contact reveal" id="contact" aria-labelledby="contact-title">
        <div className="contact-image arch-image">
          <img src={image("portrait-standing.jpg")} alt="Danél Potgieter standing in a field" />
        </div>
        <div className="contact-copy">
          <p className="label">Reach out</p>
          <h2 id="contact-title">Let’s connect</h2>
          <p className="contact-name">Danél Potgieter</p>
          <a href="mailto:potgieterdanel09@gmail.com">potgieterdanel09@gmail.com</a>
          <a href="tel:+27828475632">082 847 5632</a>
          <div className="contact-rule" />
          <p className="social-label">Pretoria | SAIT Membership ID: APP-20260518-3A4B5FA8</p>
        </div>
      </section>
    </main>
    </>
  );
}
