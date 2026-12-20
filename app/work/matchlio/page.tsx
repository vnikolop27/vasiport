import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Annotated, { type Note } from "@/components/Annotated";

export const metadata: Metadata = {
  title: "Matchlio",
  description:
    "An AI job-matching tool that scores every opening against a real resume and portfolio, and shows the evidence behind each score.",
};

const evidence: Note[] = [
  { side: "left", y: 30, ax: 31, ay: 62.7, text: "Every claim quotes the exact line from the resume or case study it rests on." },
  { side: "left", y: 68, ax: 20.4, ay: 66.9, text: "Quotes are checked against the file. If a line can’t be found word for word, it’s flagged “check”." },
  { side: "right", y: 20, ax: 91.6, ay: 17.2, text: "What the profile can’t back up is called a gap, never stretched to fit." },
  { side: "right", y: 48, ax: 91.3, ay: 28.3, text: "“Verified” needs a citation. With no evidence attached, the server downgrades it to a gap." },
  { side: "right", y: 80, ax: 89.2, ay: 75.6, text: "Experience from a nearby field counts, but is labeled transferable, not verified." },
];

const decisions = [
  {
    t: "One score, not two",
    d: "A gray “quick fit” that turned blue once a job was analyzed read as two different grades. Now every job is scored up front by a free built-in scorer, and Full analysis goes deeper on the one you pick.",
  },
  {
    t: "A summary first, details on demand",
    d: "The first analysis was one long page. It now opens on the score, a two-line verdict, why you fit and what to shore up, with requirements, case studies and resume edits in collapsible sections.",
  },
  {
    t: "Results you can trust",
    d: "Jobs stay in the city you searched (Manhattan Beach is not New York), internships are hidden unless you ask for them, and closed postings are checked and dimmed.",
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

        <figure style={{ margin: "8px 0 0" }}>
          <div className="shot">
            <img src="/work/matchlio/matches.webp" alt="Matchlio's Find jobs page: resume and portfolio on the left, '40 openings, ranked for you' on the right, each with a percentage fit and a reason." width={1600} height={1000} />
          </div>
        </figure>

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
            <Annotated
              src="/work/matchlio/evidence.webp"
              alt="Requirements for a Betterment Product Designer role: 3+ years marked Potential gap; portfolio, research and design-system requirements marked Verified match with quoted resume lines; AI tools marked Transferable match."
              w={1200}
              h={1024}
              ratio={1.55}
              imgLeft={25}
              imgWidth={50}
              notes={evidence}
              label="Full analysis · requirements"
            />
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
                  <h3>Matchwise: a web app on free AI.</h3>
                </div>
                <p>
                  A Next.js app on Vercel with a free Gemini key and a handful of job sources. It proved the idea, but
                  free AI limits stalled searches and coverage was thin.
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
                    <b>Startup &amp; remote boards · Google, Apple, Amazon · 116 Workday employers · a daily index of ~12,000 employers</b>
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
                  problem, role, process and result.
                </p>
                <div className="mid-versions">
                  <figure>
                    <div className="shot">
                      <img src="/work/matchlio/v1.webp" alt="Version 1: '23 openings, ranked for you' with category bars under each job." width={1000} height={634} loading="lazy" />
                    </div>
                    <figcaption className="mono">v1 · Matchwise, Nov</figcaption>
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
            <h2>Final design</h2>
            <p>One job, end to end: the score, the verdict, why you fit and what to fix before applying.</p>
            <figure style={{ marginTop: 8 }}>
              <div className="shot">
                <img src="/work/matchlio/analysis.webp" alt="Full analysis for a Betterment Product Designer role: 72/100, 'Consider — reasonable fit with identifiable gaps', why you fit, what to shore up, and collapsible sections." width={1400} height={1229} loading="lazy" />
              </div>
              <figcaption className="cap">Full analysis · real Betterment posting, found by the connector</figcaption>
            </figure>
            <div className="stats3">
              <div><b>16</b><span>Job sources searched in one go, from startup boards to big-company careers sites.</span></div>
              <div><b>~350k</b><span>Open listings in the daily index, from about 12,000 employers.</span></div>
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
              have, like a second score that confused people and results from the wrong city.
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
