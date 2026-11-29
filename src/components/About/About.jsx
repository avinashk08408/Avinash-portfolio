import "./About.css";
const profileImage = `${import.meta.env.BASE_URL}assets/avinash-about-1.webp`;

const statistics = [
  ["4+", "Projects"],
  ["1+", "Hackathons"],
  ["15+", "Technologies"],
];

export default function About() {
  return (
    <section id="about" className="ct-section qs-shell about-component">
      <div className="about-heading">
        <p className="ct-label">
          <span>01 PROFILE</span>
          
        </p>

        <h2>Who I am</h2>
      </div>

      <div className="about-layout">
        <div className="about-photo-column">
          <div className="about-photo-frame">
            <img
              src={profileImage}
              alt="Avinash K. outdoors on campus"
              width="1312"
              height="816"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="ct-about-copy">
          <h3>Cyber Security Student & Web Developer</h3>

          <p>
            I’m <strong>Avinash</strong>, a Cyber Security student and web developer passionate about crafting <strong>modern digital experiences</strong> and exploring the security behind them. I enjoy transforming ideas into intuitive, purposeful web applications while continuously deepening my understanding of cybersecurity, networking, and application security.
          </p>

          <p>
            I’m driven by curiosity and a hands-on mindset — building,experimenting, and refining with every project. For me, technology isn’t just about writing code; it’s about understanding systems solving meaningful problems, and creating solutions that are both <strong> functional and secure.</strong>
          </p>

          <blockquote>
            "Simplicity is the ultimate sophistication."
            <cite>— Leonardo da Vinci</cite>
          </blockquote>

          <div className="ct-stats">
            {statistics.map(([value, label]) => (
              <article key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
