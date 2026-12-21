import Image from "next/image";

export default function Home() {
  return (
    <>
      <nav aria-label="Main navigation">
        <div className="wrap">
          <div className="nav-name">Ali Mantaev</div>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#work">Work</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <main>
        <header className="wrap hero">
          <div>
            <div className="hero-kicker">Software Engineer → iOS Developer</div>
            <h1>
              I build systems that scale, and I&apos;m learning to build the apps
              people hold in their hands.
            </h1>
            <p className="lede">
              Four years engineering backend systems at RBC. Now focused on
              native iOS development — SwiftUI, systems thinking, and a
              builder&apos;s obsession with detail.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#work">
                See the SwiftUI work
              </a>
              <a className="btn btn-secondary" href="#contact">
                Get in touch
              </a>
            </div>
          </div>
          <div className="motif">
            <svg viewBox="0 0 300 300" aria-hidden="true">
              <g className="motif-line">
                <line x1="0" y1="60" x2="300" y2="60" />
                <line x1="0" y1="120" x2="300" y2="120" />
                <line x1="0" y1="180" x2="300" y2="180" />
                <line x1="0" y1="240" x2="300" y2="240" />
                <line x1="60" y1="0" x2="60" y2="300" />
                <line x1="120" y1="0" x2="120" y2="300" />
                <line x1="180" y1="0" x2="180" y2="300" />
                <line x1="240" y1="0" x2="240" y2="300" />
              </g>
              <rect
                className="motif-icon"
                x="70"
                y="70"
                width="160"
                height="160"
                rx="38"
              />
            </svg>
          </div>
        </header>

        <section id="about">
          <div className="wrap about">
            <div className="about-photo">
              <Image
                src="/images/about.jpg"
                alt="Ali Mantaev"
                fill
                sizes="(max-width: 800px) 100vw, 35vw"
              />
            </div>
            <div className="about-copy">
              <h2>A bit about me</h2>
              <p className="placeholder-note">
                Placeholder — replace with 2-3 sentences: how you got into
                engineering, why iOS specifically pulled you in, and something
                true about how you work (curious, detail-obsessed, ships things,
                whatever&apos;s actually you). Keep it conversational, not a
                résumé restated.
              </p>
              <p className="placeholder-note">
                A second photo works well further down too — you at a hackathon,
                presenting, or just at your desk — if you want a second personal
                moment near the project or contact section.
              </p>
            </div>
          </div>
        </section>

        <section id="work">
          <div className="wrap">
            <div className="section-head">
              <h2>Featured work</h2>
              <p>
                The project that best represents where I&apos;m headed — replace
                with your Potato TV / SwiftUI project details.
              </p>
            </div>
            <div className="project">
              <div className="device-frame">
                <div className="device-screen">
                  <div className="app-icon" />
                  <small>App screen placeholder</small>
                </div>
              </div>
              <div className="project-copy">
                <h3>[Project name — e.g. Potato TV iOS App]</h3>
                <p className="placeholder-note">
                  Placeholder — replace with: what the app did, your specific
                  contribution, and one concrete technical challenge you solved
                  (state management, animation, networking, etc.)
                </p>
                <div className="project-meta">
                  <span className="tag">SwiftUI</span>
                  <span className="tag">Swift</span>
                  <span className="tag">iOS</span>
                </div>
                <a className="btn btn-secondary" href="#">
                  View project →
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="experience">
          <div className="wrap">
            <div className="section-head">
              <h2>Experience</h2>
              <p>The engineering foundation behind the pivot.</p>
            </div>

            <div className="timeline-item">
              <div className="timeline-date">2022 — Present</div>
              <div className="timeline-role">
                <h3>Software Engineer, RBC (Royal Bank of Canada)</h3>
                <p className="placeholder-note">
                  Placeholder — 1-2 impact-focused bullets: what you built,
                  scale/reliability, systems you own.
                </p>
                <div className="stack-line">
                  Angular · Node.js · Spring Boot
                </div>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-date">[Dates]</div>
              <div className="timeline-role">
                <h3>iOS Development Intern, Potato TV</h3>
                <p className="placeholder-note">
                  Placeholder — what the internship covered, what you shipped.
                </p>
                <div className="stack-line">SwiftUI · Swift</div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="wrap">
            <div className="section-head">
              <h2>Skills</h2>
            </div>
            <div className="skills-grid">
              <div className="skill-group">
                <h3>iOS</h3>
                <ul>
                  <li>Swift, SwiftUI</li>
                  <li>[Add: UIKit, Combine, etc. if applicable]</li>
                </ul>
              </div>
              <div className="skill-group">
                <h3>Backend &amp; Web</h3>
                <ul>
                  <li>Angular</li>
                  <li>Node.js</li>
                  <li>Spring Boot</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="wrap contact-wrap">
            <div className="contact">
              <h2>Let&apos;s talk.</h2>
              <div className="contact-links">
                <a href="mailto:mantaev.vfl@gmail.com">
                  mantaev.vfl@gmail.com
                </a>
                <a
                  href="https://www.linkedin.com/in/ali-mantaev-2a5067178/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/mantaevvfl"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
            <div className="contact-photo">
              <Image
                src="/images/contact.jpg"
                alt="Ali Mantaev"
                fill
                sizes="120px"
              />
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">© 2026 Ali Mantaev</div>
      </footer>
    </>
  );
}
