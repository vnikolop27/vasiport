import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Annotated, { type Note } from "@/components/Annotated";

export const metadata: Metadata = {
  title: "School of Leadership",
  description:
    "Designing the About and Get in Touch pages for a youth leadership school, starting from a parent's questions.",
};




const WCAG = "Fails WCAG AA";
const problemTop: Note[] = [
  { side: "left", y: 16, ax: 53, ay: 2.4, tag: WCAG, text: "Active nav link: #2456DA on #000063 is 2.9:1. AA needs 4.5:1." },
  { side: "left", y: 44, ax: 17, ay: 47.5, text: "The first call to action leads to more reading, not a next step. The mission never says who SoL is for." },
  { side: "right", y: 16, ax: 92, ay: 2.4, text: "No “Apply” or “Partner with us” in the nav, and “Community” is vague." },
  { side: "right", y: 47, ax: 84, ay: 55.3, tag: WCAG, text: "“DOING.” #5799E2 on #C3ECFD is 2.4:1, under even the 3:1 large-text minimum." },
  { side: "right", y: 65, ax: 70, ay: 69.4, text: "“Learn more” on every section. The site invites exploring, never acting." },
  { side: "right", y: 83, ax: 75, ay: 85.3, text: "Twelve partner logos and no numbers: no alumni count, no outcomes." },
];
const aboutStory: Note[] = [
  { side: "left", y: 28, ax: 9, ay: 30, text: "A three-line origin story: why SoL exists." },
  { side: "left", y: 70, ax: 32, ay: 80.7, text: "A real group photo from the 2024 Impact Leaders Retreat in Bangkok." },
  { side: "right", y: 46, ax: 92, ay: 48, text: "A numbered timeline: Bangkok to six countries at a glance." },
];
const aboutImpact: Note[] = [
  { side: "right", y: 36, ax: 85, ay: 30, text: "The proof parents asked for, in numbers: alumni, mentors, partners and countries." },
  { side: "left", y: 58, ax: 27.8, ay: 64, text: "One clear next step, using the pilot’s primary button." },
];
const gitVersions: { src: string; label: string; alt: string; mirror?: boolean; notes: Note[] }[] = [
  {
    src: "/work/sol/git-v1.webp",
    label: "v1 · Generic form",
    alt: "First version on cream: first and last name, email, phone number, message, and an orange Send Message button.",
    notes: [
      { side: "right", y: 28, ax: 84, ay: 32, text: "Name split into first and last: two fields where one would do." },
      { side: "right", y: 46, ax: 84, ay: 40.8, text: "Asks for a phone number before anyone has said hello." },
      { side: "right", y: 64, ax: 84, ay: 56.7, text: "Nothing says when, or whether, SoL will reply." },
    ],
  },
  {
    src: "/work/sol/git-v2.webp",
    label: "v2 · Routed by topic",
    alt: "Second version, maroon header on yellow: name, email, phone with +66 code, a Topic dropdown and a message box.",
    notes: [
      { side: "right", y: 36, ax: 82, ay: 50.5, text: "Adds a +66 code for Thai numbers, but still asks for a phone up front." },
      { side: "right", y: 55, ax: 82, ay: 59.3, text: "New: a Topic dropdown sends each message to the right person." },
      { side: "right", y: 74, ax: 82, ay: 73, text: "Still nothing about when SoL will reply." },
    ],
  },
  {
    src: "/work/sol/git-v3.webp",
    label: "v3 · Expectations set first",
    mirror: true,
    alt: "Third version on lavender: a yellow 'Before you get in touch, please be advised' box beside a form with confirm email and a Topic dropdown.",
    notes: [
      { side: "left", y: 30, ax: 49.3, ay: 40.5, text: "Confirm email catches typos that would lose the reply." },
      { side: "left", y: 58, ax: 11.5, ay: 52, text: "Says up front what SoL can’t respond to, so nobody waits on a reply that won’t come." },
    ],
  },
  {
    src: "/work/sol/git-v4.webp",
    label: "v4 · Email first, form as backup",
    alt: "Final version on cyan (#99D9F7): 'Via email' with the address in a copy button, then 'Or enquiry' with name, email, 'You are a…', message and Submit.",
    notes: [
      { side: "right", y: 36, ax: 64, ay: 40, text: "Email comes first, one click to copy: the direct channel parents asked for." },
      { side: "right", y: 55, ax: 65.8, ay: 54.2, text: "Promises a reply, the worry that kept people from writing." },
      { side: "right", y: 74, ax: 72, ay: 76.7, text: "“You are a…” replaces Topic: people say who they are, SoL routes it." },
    ],
  },
];

const fails = [
  { label: "Active nav link", fg: "#2456DA", bg: "#000063", ratio: "2.9:1", need: "4.5:1", text: "Home" },
  { label: "Section heading", fg: "#5799E2", bg: "#C3ECFD", ratio: "2.4:1", need: "3:1", text: "DOING." },
  { label: "Section heading", fg: "#5798E3", bg: "#E0FE90", ratio: "2.7:1", need: "3:1", text: "HEART AND MIND." },
];


/* eslint-disable @next/next/no-img-element */
export default function SchoolOfLeadership() {
  return (
    <div className="wrap cs" id="top">
      <Header />
      <main id="content">
        <Link className="back mono" href="/#work">
          ← Selected work
        </Link>
        <h1>School of Leadership</h1>
        <p className="lede">
          I interviewed a parent, then designed About us and Get in Touch around what she needed: proof that SoL is
          real, and a direct way to reach it.
        </p>

        <dl className="meta">
          <div>
            <dt className="mono">Product</dt>
            <dd>Website redesign: About us &amp; Get in Touch</dd>
          </div>
          <div>
            <dt className="mono">Role</dt>
            <dd>UX Designer</dd>
          </div>
          <div>
            <dt className="mono">Tools</dt>
            <dd>Figma, FigJam</dd>
          </div>
          <div>
            <dt className="mono">Skills</dt>
            <dd>User interviews, UI design, component design</dd>
          </div>
        </dl>

        <figure style={{ marginTop: 40 }}>
          <div className="shot">
            <img
              src="/work/sol/about-hero.webp"
              alt="About us page hero: 'Our mission is to build the next generation of impact leaders' over a photo of a student writing on an SOL card."
              width={1400}
              height={749}
            />
          </div>
        </figure>

        <section className="row">
          <p className="mono">Context</p>
          <div className="body">
            <p>
              School of Leadership (SoL) runs leadership programs for young people, schools and companies, and has
              grown from Bangkok to six countries. Its website was hard to act on: wordy pages, no proof of past work,
              and no clear way to apply or reach out.
            </p>
            <p>
              To support that scale, my team and I conducted research and redesigned the information architecture,
              navigation and core flows. I interviewed the parent of a high schooler, designed the About us and Get in
              Touch pages, and built their components for the team’s design system.
            </p>
          </div>
        </section>

        <section className="row">
          <p className="mono">Problem</p>
          <div className="body">
            <h2>The old site looked alive but led nowhere.</h2>
            <p>
              Real photos and real people, but no way to act on them. Contrast measured from the live colors.
            </p>
          </div>
          <div className="wide">
            <Annotated
              src="/work/sol/old-home-top.webp"
              alt="Old SoL homepage, top half: navy nav, hero photo, mission statement, Learn by Doing band, partner logos."
              w={1400}
              h={1619}
              ratio={1.25}
              imgLeft={28}
              imgWidth={44}
              notes={problemTop}
              label="Old homepage"
            />

            <div className="stats3">
              <div><b>2.4:1</b><span>Lowest contrast we measured. AA needs 4.5:1 for text, 3:1 for large text.</span></div>
              <div><b>18+</b><span>Button variations across the site, from the team’s UI inventory.</span></div>
              <div><b>0</b><span>Ways to apply or partner from the navigation.</span></div>
            </div>

            <div className="fails">
              {fails.map((f) => (
                <figure key={f.text} className="fail">
                  <div className="fail-swatch" style={{ background: f.bg, color: f.fg }}>{f.text}</div>
                  <figcaption>
                    <span className="mono">{f.label}</span>
                    <b>{f.ratio} <em>Fail</em></b>
                    <span className="mono">{f.fg} on {f.bg} · needs {f.need}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="row">
          <p className="mono">Research</p>
          <div className="body">
            <h2>What I heard</h2>
            <p>
              From my interview with a parent and the team’s sessions on the old site. All three point at the same
              wall: getting in touch. These shaped my pages.
            </p>
            <div className="obs sticky">
              <figure>
                <blockquote>“I’d rather email or use WhatsApp.”</blockquote>
                <figcaption className="mono">Parent of a high schooler · my session</figcaption>
              </figure>
              <figure>
                <blockquote>“I am trying to find a way to contact the association but I can’t seem to find it.”</blockquote>
                <figcaption className="mono">International school director · team session</figcaption>
              </figure>
              <figure>
                <blockquote>“Needs more CTA. If people don’t pay attention, they might lose something and don’t know where to go.”</blockquote>
                <figcaption className="mono">Same director, wrap-up</figcaption>
              </figure>
            </div>
            <h3 style={{ marginTop: 44 }}>System pilot</h3>
            <p>
              Instead of pitching a full design system up front, we reframed it as a vote: score five pages and pilot
              the system on the highest-impact one. The approach follows Dan Mall’s design system pilot: start small,
              prove value, then scale.
            </p>
            <figure style={{ marginTop: 8 }}>
              <div className="shot">
                <img src="/work/sol/pilot-scoring.webp" alt="System pilot scoring table: five pages scored on six criteria; the homepage averages 7.8, the highest." width={1764} height={1066} loading="lazy" />
              </div>
              <figcaption className="cap">The pilot vote · each page scored 1–10 on six criteria</figcaption>
            </figure>
          </div>
        </section>

        <section className="row">
          <p className="mono">Process</p>
          <div className="body">
            <h2>What I designed</h2>
            <ol className="steps">
              <li>
                <div className="step-head">
                  <span className="mono">01</span>
                  <h3>Designed About us to answer “is this real?”</h3>
                </div>
                <p>
                  A real origin story and timeline, real photos instead of stock imagery, and the proof that was missing
                  before (alumni, mentors, partners and countries) in numbers.
                </p>
                <Annotated src="/work/sol/about-story-sec.webp" alt="Where we started: origin story, a group photo from the Impact Leaders Retreat Bangkok 2024, and a numbered timeline." w={1200} h={869} ratio={1.9} imgLeft={22} imgWidth={56} notes={aboutStory} label="About us · our story" />
                <Annotated src="/work/sol/about-impact-sec.webp" alt="The SOL Collective on cyan: 100+ alumni, 40+ mentors and instructors, 40+ partner organizations, 6 countries, and a Learn More button." w={1200} h={520} ratio={2.3} imgLeft={21} imgWidth={58} notes={aboutImpact} label="About us · the SOL Collective" />
              </li>
              <li>
                <div className="step-head">
                  <span className="mono">02</span>
                  <h3>Turned Get in Touch from a blank box into a clear path.</h3>
                </div>
                <p>
                  Four versions. v4 answers the parent directly: the email address comes first, one click to copy,
                  and the form becomes a short backup that promises a reply.
                </p>
                <Annotated src={gitVersions[0].src} alt={gitVersions[0].alt} w={900} h={938} ratio={1.6} imgLeft={6} imgWidth={44} notes={gitVersions[0].notes} label={gitVersions[0].label} />
                <div className="mid-versions">
                  {[1, 2].map((k) => (
                    <figure key={k}>
                      <div className="shot">
                        <img src={gitVersions[k].src} alt={gitVersions[k].alt} width={900} height={938} loading="lazy" />
                      </div>
                      <figcaption className="mono">{gitVersions[k].label}</figcaption>
                    </figure>
                  ))}
                </div>
                <Annotated src={gitVersions[3].src} alt={gitVersions[3].alt} w={900} h={938} ratio={1.6} imgLeft={6} imgWidth={44} notes={gitVersions[3].notes} label={gitVersions[3].label} />
              </li>
              <li>
                <div className="step-head">
                  <span className="mono">03</span>
                  <h3>Turned my pages into reusable parts.</h3>
                </div>
                <p>
                  The pieces my pages repeat became components with states, so anyone on the team could drop them into
                  another page and get the same behavior.
                </p>
                <div className="kit">
                  <div className="kit-item kit-wide">
                    <p className="mono kit-label">Topic dropdown → “You are a…”</p>
                    <div className="dd-compare">
                      <figure>
                        <img src="/work/sol/topic-menu.webp" alt="Topic dropdown open with seven categories: Student Programs, Parent Questions, Partnerships & Collaboration, Volunteer Opportunities, Events & Workshops, Other, Feedback." width={567} height={472} loading="lazy" />
                        <figcaption className="cap">Explored · 7 topic categories</figcaption>
                      </figure>
                      <span className="ba-arrow" aria-hidden="true">→</span>
                      <figure>
                        <img src="/work/sol/youarea-field.webp" alt="Final form field labeled 'You are a…' on the cyan Get in Touch page." width={656} height={114} loading="lazy" />
                        <figcaption className="cap">Shipped in the final form · one question</figcaption>
                      </figure>
                    </div>
                    <p className="kit-note">
                      Seven topics asked people to sort their own message. The final form asks one thing they always
                      know, who they are, and SoL routes it from there.
                    </p>
                  </div>
                </div>
                <figure style={{ marginTop: 20 }}>
                  <div className="shot inputs-frame">
                    <video
                      src="/work/sol/inputs-demo.mp4"
                      poster="/work/sol/inputs-demo-poster.webp"
                      width={1146}
                      height={312}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label="Changing the Inputs component in Figma's properties panel: the field switches through Focused, Filled and Error states, then Small, Medium, Large and Dropdown sizes, and the Optional label toggles off."
                    />
                  </div>
                  <figcaption className="cap">Inputs component · switching State, Size and the Optional toggle</figcaption>
                </figure>
              </li>
            </ol>
          </div>
        </section>

        <section className="row">
          <p className="mono">Outcome</p>
          <div className="body">
            <h2>Final design</h2>
            <p>The redesigned homepage, from the new hero down to the Get in Touch form at the end.</p>
            <figure style={{ marginTop: 8 }}>
              <div className="shot scroller" tabIndex={0} aria-label="Final homepage, scrollable">
                <img src="/work/sol/new-home-full.webp" alt="The final homepage: blue hero, pathway cards, who we are, impact numbers on cyan, testimonials, partner logos, stories, and the Get in Touch form at the end." width={1200} height={4958} loading="lazy" />
              </div>
              <figcaption className="cap">Homepage · scroll inside, down to Get in Touch</figcaption>
            </figure>
          </div>
        </section>

        <section className="row">
          <p className="mono">Reflection</p>
          <div className="body">
            <h2>Trust lives in the details.</h2>
            <p>
              One interview changed what I designed. The parent didn’t need more information about SoL; she needed proof
              that it’s real and a direct way to reach a person. That shaped both pages, from the numbers on About us to
              putting the email ahead of the form.
            </p>
            <p>
              Working inside a team system taught me to design in parts. Piloting on the homepage first gave my pages
              shared building blocks, and turning my own pieces into components with states meant the team could reuse
              them instead of redrawing them.
            </p>
            <p>
              Next, I’d test both pages with parents: can they find how to reach SoL, and does About us make them trust
              it more?
            </p>
          </div>
        </section>

        <div className="next" style={{ cursor: "default" }}>
          <span>
            <span className="mono" style={{ color: "var(--muted)" }}>
              Next
            </span>
            <br />
            <Link className="t" href="/work/hellas-direct" style={{ textDecoration: "none" }}>
              Hellas Direct →
            </Link>
          </span>
        </div>
      </main>
      <Footer connect={false} />
      <Reveal />
    </div>
  );
}
