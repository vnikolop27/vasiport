import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Annotated, { type Note } from "@/components/Annotated";

export const metadata: Metadata = {
  title: "School of Leadership",
  description:
    "Designing the About and Get in Touch pages for a youth leadership school, starting from a parent's questions.",
};

const heard = [
  {
    theme: "Finding programs",
    notes: [
      { text: "Word of mouth and personal networks come first", key: false },
      { text: "Online research only plays a supporting role", key: false },
    ],
  },
  {
    theme: "Deciding to trust",
    notes: [
      { text: "No past projects, outcomes or testimonials makes value hard to judge", key: true },
      { text: "Showing real work builds trust", key: true },
      { text: "If the first screen doesn’t land, they won’t scroll", key: false },
    ],
  },
  {
    theme: "Reaching out",
    notes: [
      { text: "A form with no guaranteed reply feels like a dead end", key: true },
      { text: "Prefers direct channels like email or WhatsApp", key: false },
    ],
  },
  {
    theme: "What matters",
    notes: [
      { text: "Overall growth (resilience, teamwork, empathy) over grades", key: false },
      { text: "A clear starting point, with flexibility along the way", key: false },
    ],
  },
];

const palette = [
  { name: "Primary 900", hex: "#0A1642" },
  { name: "Primary 700", hex: "#1E3486" },
  { name: "Primary 500", hex: "#324CD5" },
  { name: "Primary 300", hex: "#8494E5" },
  { name: "Primary 100", hex: "#D6DCF6" },
  { name: "Pink 300", hex: "#FFCCD9" },
  { name: "Yellow 300", hex: "#FFE699" },
  { name: "Cyan 300", hex: "#99D9F7" },
  { name: "Neutral 900", hex: "#1A1A1A" },
  { name: "Neutral 50", hex: "#F5F5F5" },
];


const WCAG = "Fails WCAG AA";
const problemTop: Note[] = [
  { side: "left", y: 16, ax: 53, ay: 2.4, tag: WCAG, text: "Active nav link: #2456DA on #000063 is 2.9:1. AA needs 4.5:1." },
  { side: "left", y: 44, ax: 17, ay: 47.5, text: "The first call to action leads to more reading, not a next step. The mission never says who SoL is for." },
  { side: "right", y: 16, ax: 92, ay: 2.4, text: "No “Apply” or “Partner with us” in the nav, and “Community” is vague." },
  { side: "right", y: 47, ax: 84, ay: 55.3, tag: WCAG, text: "“DOING.” #5799E2 on #C3ECFD is 2.4:1, under even the 3:1 large-text minimum." },
  { side: "right", y: 65, ax: 70, ay: 69.4, text: "“Learn more” on every section. The site invites exploring, never acting." },
  { side: "right", y: 83, ax: 75, ay: 85.3, text: "Twelve partner logos and no numbers: no alumni count, no outcomes." },
];
const problemBottom: Note[] = [
  { side: "left", y: 22, ax: 40, ay: 12.9, tag: WCAG, text: "“HEART AND MIND.” #5798E3 on #E0FE90 is 2.7:1." },
  { side: "left", y: 46, ax: 13, ay: 33.8, text: "Another “Learn more,” in another color." },
  { side: "right", y: 62, ax: 68.8, ay: 71.5, text: "A peach pill for a different call to action." },
  { side: "right", y: 84, ax: 64.5, ay: 89, text: "And a square gray Sign Up. Same job, three more looks." },
];
const aboutHero: Note[] = [
  { side: "left", y: 30, ax: 21, ay: 23, text: "The mission in one line on the first screen: parents said they won’t scroll if it doesn’t land." },
  { side: "right", y: 18, ax: 86.3, ay: 5, text: "“Partner with Us” stays in the nav on every page." },
  { side: "right", y: 66, ax: 60, ay: 76, text: "A real moment from an SoL program, not stock imagery." },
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
const oldButtons = ["lime", "mint", "salmon", "sky", "peach", "signup", "gray"];


const formNotes = [
  { id: "photo", side: "left", y: 47.7, len: 36, text: "A real SoL event, not stock: the proof of real work that parents said builds trust." },
  { id: "intro", side: "right", y: 29.6, len: 29, text: "Names both audiences, young leaders and organizations, so everyone knows the form is for them." },
  { id: "you", side: "right", y: 59.6, len: 163, text: "“You are a…” routes each message to the right person at SoL." },
  { id: "cta", side: "right", y: 84.3, len: 143, text: "The same primary button from the pilot kit, used on every page." },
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
          Designing the About and Get in Touch pages for a youth leadership school, and the reusable components
          behind them.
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
          <figcaption className="mono">About us, final design</figcaption>
        </figure>

        <section className="row">
          <p className="mono">Context</p>
          <div className="body">
            <p>
              School of Leadership (SoL) runs leadership programs in Bangkok for young people, schools and
              companies. Its website was hard to act on: wordy pages, no proof of past work, and no clear way to
              apply or reach out.
            </p>
            <p>
              As part of a student design team, we redesigned the site. The team interviewed eight people across
              SoL’s audiences. I interviewed the parent of a high schooler, then designed the About us and Get in
              Touch pages.
            </p>
          </div>
        </section>

        <section className="row">
          <p className="mono">Problem</p>
          <div className="body">
            <h2>The old site looked alive but led nowhere.</h2>
            <p>
              Real photos and real people, but no way to act on them. Our team audited every page; these are the
              old homepage’s problems, with contrast measured from the live colors.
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
              label="Old homepage · top"
            />
            <Annotated
              src="/work/sol/old-home-bottom.webp"
              alt="Old SoL homepage, bottom half: Every journey band on lime, testimonial, community sign-up and footer."
              w={1400}
              h={1165}
              ratio={1.6}
              imgLeft={25}
              imgWidth={50}
              notes={problemBottom}
              label="Old homepage · bottom"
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

            <figure className="btn-strip">
              <div className="btn-row">
                {oldButtons.map((b) => (
                  <img key={b} src={`/work/sol/btn-${b}.webp`} alt="" height={56} loading="lazy" />
                ))}
              </div>
              <figcaption className="mono">Seven looks for “do something” on just two pages. Site-wide, the team counted 18+.</figcaption>
            </figure>
          </div>
        </section>

        <section className="row">
          <p className="mono">Ideation</p>
          <div className="body">
            <h2>How the team got there</h2>
            <p>
              The groundwork was shared. Harshita Dandu led the design system; I owned About us and Get in Touch.
            </p>
            <ol className="flow">
              <li><span className="mono">01</span><b>Site audit</b><p>Strong credibility signals, but built for exploring, not acting: no metrics, no partner path, “Learn More” everywhere.</p></li>
              <li><span className="mono">02</span><b>8 interviews</b><p>Students, parents, schools, companies and funders, each watched using the live site.</p></li>
              <li><span className="mono">03</span><b>Landscape audit</b><p>Four youth, mission-driven sites. They lead with story, clear value and action-first CTAs.</p></li>
              <li><span className="mono">04</span><b>Explore → Evaluate → Act</b><p>One architecture every audience moves through, from programs to proof to a next step.</p></li>
              <li><span className="mono">05</span><b>Four-item nav</b><p>Programs, About SOL, Get Involved, Stories, with Get in Touch kept visible on every page.</p></li>
              <li><span className="mono">06</span><b>Structure first</b><p>Lo-fi wireframes to agree on order and CTAs with the client before any visual style.</p></li>
              <li><span className="mono">07</span><b>Extract components</b><p>A UI inventory showed every page solving the same problem differently, with 18+ button variations. Stakeholders voted on one page to pilot a system on (below).</p></li>
            </ol>
            <div className="pgrid">
              <figure>
                <div className="shot"><img src="/work/sol/process-audit.webp" alt="Annotated audit of the old SoL site: green notes on credibility signals, red notes on repetitive Learn More CTAs and missing metrics." width={1191} height={670} loading="lazy" /></div>
                <figcaption className="mono">01 · Site audit</figcaption>
              </figure>
              <figure>
                <div className="shot"><img src="/work/sol/process-arch.webp" alt="System architecture: users flow into SOL, then Programs, Mentors, Impact, Community, Application Journey and Partner with us, along an Explore, Evaluate, Act scale." width={951} height={681} loading="lazy" /></div>
                <figcaption className="mono">04 · Explore → Evaluate → Act</figcaption>
              </figure>
              <figure>
                <div className="shot"><img src="/work/sol/process-ia.webp" alt="Information architecture tree: Home, Programs, About SOL, Stories, Get Involved, Get in Touch, language toggle and footer." width={1457} height={658} loading="lazy" /></div>
                <figcaption className="mono">05 · Information architecture</figcaption>
              </figure>
              <figure>
                <div className="shot"><img src="/work/sol/process-lofi.webp" alt="Grayscale low-fidelity wireframes of the Programs, Corporate Leadership and About pages." width={1457} height={658} loading="lazy" /></div>
                <figcaption className="mono">06 · Lo-fi wireframes</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="row">
          <p className="mono">Pilot</p>
          <div className="body">
            <h2>Proving the system on one page first.</h2>
            <p>
              The team pitched a full design system. The founder wasn’t ready to commit to building a system before
              seeing pages, so Harshita ran a workshop with design, engineering, content and the founder to vote on
              the highest-impact page. The homepage won, and became the pilot: start small, prove value, then scale.
            </p>
            <figure style={{ margin: "8px 0 8px" }}>
              <div className="shot">
                <img src="/work/sol/pilot-scoring.webp" alt="System pilot scoring table: Homepage, Programs, About us, Corporate partnership and Individual program pages scored on business impact, technical feasibility, marketing potential, common component potential, common pattern potential and scope. Homepage averages 7.8, the highest." width={1764} height={1066} loading="lazy" />
              </div>
              <figcaption className="mono">The pilot vote · each page scored 1–10 on six criteria</figcaption>
            </figure>
            <p>
              We scored five candidate pages on six criteria. The homepage came out on top (7.8) mostly because it
              shares more components with the rest of the site than any other page (9/10): fix it, and you fix pieces
              of every page. My About us page scored lowest (5.0), so instead of piloting the system, it was built
              from the parts the pilot produced.
            </p>
            <p>
              Patterns the pilot repeated became components with documented states. Those components then carried
              over to the rest of the site, including my About us and Get in Touch pages.
            </p>
          </div>
          <div className="wide">
            <figure className="scroll-video">
              <div className="shot">
                <video
                  src="/work/sol/home-scroll.mp4"
                  poster="/work/sol/home-scroll-poster.webp"
                  width={1200}
                  height={720}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Scrolling through the pilot homepage from the hero, past pathway cards, impact numbers, testimonials and partners, ending on the Get in Touch form."
                />
              </div>
              <figcaption className="mono">The pilot homepage · scroll-through, ending at Get in Touch</figcaption>
            </figure>
          </div>
          <div className="wide">
            <p className="body-note">
              The pilot’s closing form uses the same fields as my Get in Touch page, so a parent can reach SoL from the
              homepage without hunting for a contact link.
            </p>
            <figure className="aform">
              <div className="aform-stage">
                <img src="/work/sol/pilot-form.webp" alt="Homepage contact form: a photo of a speaker at an SoL event beside the heading 'The future is built together.', fields for full name, email, 'You are a…' and message, and a Get in Touch button." width={1280} height={746} loading="lazy" />
                {formNotes.map((n) => (
                  <div key={n.id} className={`aform-note ${n.side}`} style={{ top: `${n.y}%` }}>
                    <span className="aform-line" style={n.side === "left" ? { left: "100%", width: `${n.len}%` } : { right: "100%", width: `${n.len}%` }} />
                    <p>{n.text}</p>
                  </div>
                ))}
                <div className="aform-red" style={{ top: "37.2%" }}><b>6</b></div>
                <div className="aform-red" style={{ top: "41.6%" }}><b>59</b></div>
                <div className="aform-red" style={{ top: "46.2%" }}><b>24</b></div>
                <div className="aform-red" style={{ top: "84.3%", left: "45.6%" }}><b>56</b></div>
              </div>
              <figcaption className="mono">One form for every audience: students, parents, schools and partners</figcaption>
            </figure>
          </div>
        </section>

        <section className="row">
          <p className="mono">Research</p>
          <div className="body">
            <h2>What I heard</h2>
            <p>From my interview with the parent of a high schooler. Parents often decide, or help decide, whether a student joins.</p>
            <figure>
              <div className="shot affinity">
                {heard.map((c) => (
                  <div className="cluster" key={c.theme}>
                    <h4 className="mono">{c.theme}</h4>
                    <ul>
                      {c.notes.map((n) => (
                        <li className={`note${n.key ? " key" : ""}`} key={n.text}>
                          <p>{n.text}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <figcaption className="mono legend2">
                <span>
                  <span className="dot"></span>Shaped my pages
                </span>
              </figcaption>
            </figure>
            <h3 style={{ marginTop: 36 }}>What the old site showed</h3>
            <p>Our team’s usability sessions on the existing site kept hitting the same wall: getting in touch.</p>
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
                  The whole page, top to bottom: a mission people get in one line, an origin story with a timeline from
                  Bangkok to six countries, real photos instead of stock imagery, the people behind SoL, and the proof that
                  was missing before (alumni, mentors, partners and countries) on the cyan SOL Collective band.
                </p>
                <Annotated src="/work/sol/about-hero-sec.webp" alt="About us hero: navigation with Partner with Us, the mission headline on blue, and a photo of a student writing on an SOL card." w={1200} h={712} ratio={2} imgLeft={21} imgWidth={58} notes={aboutHero} label="About us · hero" />
                <Annotated src="/work/sol/about-story-sec.webp" alt="Where we started: origin story, a group photo from the Impact Leaders Retreat Bangkok 2024, and a numbered timeline." w={1200} h={869} ratio={1.9} imgLeft={22} imgWidth={56} notes={aboutStory} label="About us · our story" />
                <Annotated src="/work/sol/about-impact-sec.webp" alt="The SOL Collective on cyan: 100+ alumni, 40+ mentors and instructors, 40+ partner organizations, 6 countries, and a Learn More button." w={1200} h={520} ratio={2.3} imgLeft={21} imgWidth={58} notes={aboutImpact} label="About us · the SOL Collective" />
              </li>
              <li>
                <div className="step-head">
                  <span className="mono">02</span>
                  <h3>Turned Get in Touch from a blank box into a clear path.</h3>
                </div>
                <p>
                  Four versions. v1 was a generic form. v2 added a topic so messages reach the right person, and v3 a notice
                  setting expectations. v4 answers the parent directly: the email address comes first, one click to copy,
                  and the form becomes a short backup that promises a reply.
                </p>
                {gitVersions.map((v) => (
                  <Annotated
                    key={v.label}
                    src={v.src}
                    alt={v.alt}
                    w={900}
                    h={938}
                    ratio={1.6}
                    imgLeft={v.mirror ? 50 : 6}
                    imgWidth={44}
                    notes={v.notes}
                    label={v.label}
                  />
                ))}
              </li>
              <li>
                <div className="step-head">
                  <span className="mono">03</span>
                  <h3>Turned my pages into reusable parts.</h3>
                </div>
                <p>
                  Instead of drawing each screen by hand, I built the pieces my pages repeat as components with
                  states, on top of the palette and type scale the team agreed on. Anyone on the team could drop them
                  into another page and get the same behavior.
                </p>
                <div className="kit">
                  <div className="kit-item kit-wide">
                    <p className="mono kit-label">Topic dropdown · 9 variants</p>
                    <div className="dd-row">
                      <div className="dd-state">
                        <div className="dd"><span className="ph-t">Select a topic</span><i /></div>
                      </div>
                      <div className="dd-state">
                        <div className="dd open"><span className="ph-t">Select a topic</span><i /></div>
                        <ul className="dd-menu">
                          <li>Student Programs</li>
                          <li className="hov">Parent Questions</li>
                          <li>Partnerships &amp; Collaboration</li>
                          <li>Volunteer Opportunities</li>
                          <li>Events &amp; Workshops</li>
                          <li>Other</li>
                          <li>Feedback</li>
                        </ul>
                      </div>
                      <div className="dd-state">
                        <div className="dd"><span>Parent Questions</span><i /></div>
                      </div>
                    </div>
                    <p className="kit-note">
                      Routes each message to the right person, so a parent’s question doesn’t land in the same pile as
                      a sponsorship pitch.
                    </p>
                  </div>
                  <div className="kit-item">
                    <p className="mono kit-label">Impact card</p>
                    <div className="impact-row">
                      <div className="impact"><b>100+</b><span>Alumni across the globe</span></div>
                      <div className="impact"><b>6</b><span>Countries reached</span></div>
                    </div>
                    <p className="kit-note">One card, any number. Built for the proof parents asked for, reusable anywhere SoL shows results.</p>
                  </div>
                  <div className="kit-item">
                    <p className="mono kit-label">Calls to action · default / hover</p>
                    <div className="cta-row">
                      <span className="cta">Share your own story</span>
                      <span className="cta hover">Share your own story →</span>
                    </div>
                    <div className="cta-row">
                      <span className="cta2">Explore programs</span>
                      <span className="cta2 hover">Explore programs →</span>
                    </div>
                    <p className="kit-note">The old site had too few next steps. These give every section one clear action.</p>
                  </div>
                </div>
                <figure style={{ marginTop: 20 }}>
                  <div className="shot palette">
                    {palette.map((c) => (
                      <div key={c.hex}>
                        <span style={{ background: c.hex }} />
                        <b>{c.name}</b>
                        <i>{c.hex}</i>
                      </div>
                    ))}
                  </div>
                  <figcaption className="mono">Palette the components use, decided as a team</figcaption>
                </figure>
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
                  <figcaption className="mono">Inputs component · switching State, Size and the Optional toggle</figcaption>
                </figure>
              </li>
            </ol>
          </div>
        </section>

        <section className="row">
          <p className="mono">Next</p>
          <div className="body">
            <h2>What I’d measure next.</h2>
            <p>
              How many Get in Touch messages arrive by topic, and how many people who start the form finish it.
              And whether About us visitors go on to explore programs, which would show the page is doing its job
              of building trust.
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
    </div>
  );
}
