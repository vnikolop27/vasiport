import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Matchlio",
  description:
    "An AI job-matching tool that scores every opening against a real resume and portfolio, and shows the evidence behind each score.",
};

// Numbered pins on the requirements screen (x, y in % of the image).
const pins = [
  { x: 2.8, y: 18.1, text: "The posting asks for 3+ years and your resume shows about 1. Matchlio doesn’t round that up: it marks it as a gap." },
  { x: 2.8, y: 29.5, text: "A requirement only counts as met when there’s proof from your own work. If the AI marks something as met but shows no proof, the app changes it back to a gap." },
  { x: 2.8, y: 41.6, text: "This is the proof: a sentence copied from your Hellas Direct case study, so you can read it yourself instead of trusting a score." },
  { x: 2.8, y: 51, text: "AI can misremember or reword a sentence. So Matchlio searches your actual file for it. “Found in source” means you really wrote it; if it isn’t there, it says “check”." },
  { x: 2.8, y: 75.1, text: "Experience from a nearby area still counts, but it’s labeled transferable, not a full match." },
];

const decisions = [
  {
    t: "It knows when you applied",
    d: "Indeed asks “Did you apply?” when you come back. Matchlio doesn’t ask. It reads the confirmation emails application systems send, and an optional browser extension notices when you press Submit, so the job moves to Applied with the real date. It only marks jobs you found in Matchlio, and reads only confirmation emails.",
  },
  {
    t: "A summary first, details on demand",
    d: "The first analysis was one long page. It now opens on the score, a two-line verdict, why you fit and what to shore up, with requirements, case studies and resume edits in collapsible sections.",
  },
  {
    t: "Junior means junior",
    d: "An entry-level search used to return roles asking for 3 to 8 years. Now it keeps only roles that say they’re early-career, even if that’s a handful, and lists roles one step up separately under “You could also apply to”, each with the years it asks for.",
  },
];

// Based on the captions in Vasili's Figma file, as bullets for skimming.
const screens: { name: string; points: string[]; img: string; h: number; alt: string }[] = [
  {
    name: "Find jobs that fit your work",
    points: [
      "Upload your resume and portfolio once",
      "Finds live openings across 16 job sources and ranks each by how well your experience fits, with the reason",
      "Reads the case studies on your portfolio site; Behance, Notion or Figma sites can be uploaded as PDFs",
      "Imports LinkedIn job alerts from Gmail, reading only those emails and never sending anything",
      "Entry-level and junior searches show only early-career roles, plus a separate list of roles one step up",
    ],
    img: "/work/matchlio/s-find.webp",
    h: 875,
    alt: "Find jobs: resume and portfolio on the left; 40 openings ranked on the right, each a card with its fit percentage, why you qualify and a Full analysis button.",
  },
  {
    name: "Check a job",
    points: [
      "Paste a posting or its link",
      "Get a weighted match score with verified evidence",
      "See your best 2–3 projects for this role",
      "Get resume edits, never invented experience",
    ],
    img: "/work/matchlio/s-check.webp",
    h: 875,
    alt: "Analyze a job: a Greenhouse posting link and the pasted Betterment job description, ready to analyse.",
  },
  {
    name: "Profile",
    points: [
      "Built only from the documents you add",
      "Every item links back to the line it was read from",
      "Anything not found word for word is flagged “check”",
      "Edit or remove anything that’s wrong",
    ],
    img: "/work/matchlio/s-profile.webp",
    h: 875,
    alt: "Profile: a drop zone for files, the three sources read (resume and two case studies), and the portfolio projects pulled from them.",
  },
  {
    name: "Portfolio review",
    points: [
      "Feedback from a hiring manager’s point of view",
      "What a recruiter sees in the first 10 seconds",
      "What works, what doesn’t, and what to fix first",
      "A score out of 100 across 7 weighted criteria",
    ],
    img: "/work/matchlio/s-review.webp",
    h: 875,
    alt: "Portfolio review results: a 76 out of 100 score ring, an overall assessment, and the category breakdown starting with case study storytelling.",
  },
  {
    name: "My jobs",
    points: [
      "Every job you saved or analysed, by stage: Saved, Applied, Offer, Rejected",
      "Change the stage as you apply",
      "Kept with your profile",
    ],
    img: "/work/matchlio/s-myjobs.webp",
    h: 797,
    alt: "My jobs board with four columns: Saved, Applied, Offer and Rejected, each job card showing its fit percentage and a reason.",
  },
];

/* eslint-disable @next/next/no-img-element */
export default function Matchlio() {
  return (
    <div className="wrap cs" id="top">
      <Header />
      <main id="content">
        <Link className="back mono" href="/#work">
          ← Selected work
        </Link>
        <h1>Matchlio</h1>
        <p className="lede">
          An AI job-matching tool that scores every opening against your real resume and portfolio, and shows the
          evidence behind each score.
        </p>

        <dl className="meta">
          <div>
            <dt className="mono">Product</dt>
            <dd>AI job matching for designers and students</dd>
          </div>
          <div>
            <dt className="mono">Role</dt>
            <dd>Product designer &amp; builder (solo)</dd>
          </div>
          <div>
            <dt className="mono">Tools</dt>
            <dd>Figma, Next.js, Claude, MCP</dd>
          </div>
          <div>
            <dt className="mono">Timeline</dt>
            <dd>Nov – Dec 2026 · live, in personal use</dd>
          </div>
        </dl>
        <section className="row">
          <p className="mono">Context</p>
          <div className="body">
            <p>
              Matchlio started as a six-slide pitch for a GenAI class. Then I built it for real, because I needed it:
              I was applying for design roles and spending more time sorting listings than applying to them.
            </p>
          </div>
        </section>

        <section className="row">
          <p className="mono">Problem</p>
          <div className="body">
            <h2>Job search tools match words, not work.</h2>
            <ul className="plain">
              <li>Boards match keywords in titles. A designer sees “UX” roles asking for 8 years and misses “Product Designer” roles that fit.</li>
              <li>Fit scores elsewhere don’t explain themselves: a percentage, no reason.</li>
              <li>Openings are scattered across dozens of boards and company careers pages.</li>
            </ul>
          </div>
        </section>

        <section className="row">
          <p className="mono">What it does</p>
          <div className="body">
            <h2>Five screens, one job search</h2>
          </div>
          <div className="wide">
            <div className="does">
              {screens.map((x) => (
                <figure key={x.name} className="does-item">
                  <figcaption>
                    <h3>{x.name}</h3>
                    <ul className="does-list">
                      {x.points.map((n) => (
                        <li key={n}>{n}</li>
                      ))}
                    </ul>
                  </figcaption>
                  <div className="shot">
                    <img src={x.img} alt={x.alt} width={1400} height={x.h} loading="lazy" />
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="row">
          <p className="mono">Principle</p>
          <div className="body">
            <h2>Evidence over scores.</h2>
            <p>
              Job matchers score your CV against jobs you’ve already found. Matchlio finds the jobs for you and
              scores each one against your case studies as well as your resume. It shows which project proves you
              can do the work, and costs nothing per job.
            </p>
          </div>
          <div className="wide">
            <figure className="pins">
              <div className="pins-img shot">
                <img
                  src="/work/matchlio/requirements.webp"
                  alt="Full analysis requirements for a Betterment Product Designer role: 3+ years marked Potential gap, the portfolio requirement marked Verified match with two quoted lines found in the source, and AI tools marked Transferable match."
                  width={1406}
                  height={1026}
                  loading="lazy"
                />
                {pins.map((p, i) => (
                  <span key={i} className="pin" style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-hidden="true">
                    {i + 1}
                  </span>
                ))}
              </div>
              <figcaption>
                <p className="mono">Full analysis · requirements</p>
                <ol className="pins-list">
                  {pins.map((p, i) => (
                    <li key={i}>
                      <span className="pin pin-static">{i + 1}</span>
                      <span>{p.text}</span>
                    </li>
                  ))}
                </ol>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="row">
          <p className="mono">Process</p>
          <div className="body">
            <h2>Three versions in six weeks</h2>
            <ol className="steps">
              <li>
                <div className="step-head">
                  <span className="mono">01</span>
                  <h3>A standalone web app.</h3>
                </div>
                <p>
                  A Next.js app on Vercel with a handful of job sources. It proved the idea, but searches stalled and
                  coverage was thin.
                </p>
              </li>
              <li>
                <div className="step-head">
                  <span className="mono">02</span>
                  <h3>Split the product in two.</h3>
                </div>
                <p>
                  I moved the app inside Claude and built a separate jobs connector that searches without using AI.
                  Searching got cheap and fast, and sources grew from a handful to sixteen.
                </p>
                <div className="arch" aria-label="How Matchlio fits together">
                  <div className="arch-box">
                    <span className="mono">App · runs in Claude</span>
                    <b>Reads your resume and case studies, scores and explains each match</b>
                  </div>
                  <span className="arch-arrow" aria-hidden="true">⇄</span>
                  <div className="arch-box">
                    <span className="mono">Jobs connector · MCP server</span>
                    <b>Finds live openings, reads full postings, checks if they’re still open. No AI.</b>
                  </div>
                  <span className="arch-arrow" aria-hidden="true">→</span>
                  <div className="arch-box arch-src">
                    <span className="mono">16 sources</span>
                    <b>Startup &amp; remote boards · Google, Apple, Amazon · 116 Workday employers · a daily index of ~11,000 employers</b>
                  </div>
                </div>
              </li>
              <li>
                <div className="step-head">
                  <span className="mono">03</span>
                  <h3>Matchlio: every job scored, for free.</h3>
                </div>
                <p>
                  Renamed, with a built-in scorer that rates every job without an AI request. It also reads your
                  portfolio site, imports LinkedIn job alerts from Gmail, and checks each case study for a clear
                  problem, role, research, process and result.
                </p>
                <div className="mid-versions">
                  <figure>
                    <div className="shot">
                      <img src="/work/matchlio/v1.webp" alt="Version 1: '23 openings, ranked for you' with category bars under each job." width={1000} height={634} loading="lazy" />
                    </div>
                    <figcaption className="mono">v1 · Nov</figcaption>
                  </figure>
                  <figure>
                    <div className="shot">
                      <img src="/work/matchlio/dashboard.webp" alt="Current dashboard: best live match 76%, top matches with Analyse buttons, next steps and profile strength." width={1400} height={861} loading="lazy" />
                    </div>
                    <figcaption className="mono">v3 · Matchlio dashboard, Dec</figcaption>
                  </figure>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section className="row">
          <p className="mono">Before and after</p>
          <div className="body">
            <h2>From the November build to my Figma design</h2>
            <p>
              The same Find jobs screen, changing step by step: the top bar becomes a sidebar, the type and labels
              change, the spacing opens up, and the job rows become cards.
            </p>
            <figure style={{ margin: "20px 0 0" }}>
              <div className="shot">
                <video
                  src="/work/matchlio/before-after.mp4"
                  poster="/work/matchlio/before-after-poster.webp"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  width={1440}
                  height={810}
                  aria-label="Animation: Matchlio's Find jobs screen changes from a cobalt top bar with Space Grotesk headings to a cobalt sidebar, Inter headings, more spacing and job cards with rounded corners."
                  style={{ display: "block", width: "100%", height: "auto" }}
                />
              </div>
              <figcaption className="mono">
                Animation made with{" "}
                <a href="https://github.com/heydamir/unslop" target="_blank" rel="noopener noreferrer">
                  unslop by @heydamir
                </a>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="row">
          <p className="mono">Decisions</p>
          <div className="body">
            <h2>What I changed after using it</h2>
            <div className="dec">
              {decisions.map((d) => (
                <div key={d.t}>
                  <h3>{d.t}</h3>
                  <p>{d.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="row">
          <p className="mono">Outcome</p>
          <div className="body">
            <h2>Where it stands</h2>
            <div className="stats3" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
              <div><b>~300k</b><span>Open listings in the job index, from about 11,000 employers’ careers pages.</span></div>
              <div><b>0</b><span>AI requests to search and score a list. AI is saved for the one job you open.</span></div>
            </div>
          </div>
        </section>

        <section className="row">
          <p className="mono">Reflection</p>
          <div className="body">
            <h2>Designing AI means designing for trust.</h2>
            <p>
              Getting a model to produce a score was the easy part. The work was deciding what the product must never
              claim without proof, and making that visible: every claim cited, every gap named.
            </p>
            <p>
              Building it myself changed how I design. Using Matchlio every day showed me problems no mockup would
              have.
            </p>
            <p>Next, I’d test it with other job seekers and add sign-in before sharing it more widely.</p>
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
