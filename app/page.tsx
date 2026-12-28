import VisualArts from "@/components/VisualArts";
import TypeIn from "@/components/TypeIn";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GooglyEyes from "@/components/GooglyEyes";
import Playground from "@/components/Playground";
import { projects, type Project } from "@/lib/projects";

function Card({ p, index }: { p: Project; index: number }) {
  const inner = (
    <>
      <div className="thumb" style={{ background: p.tint }}>
        {p.solThumb ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="sol-logo" src="/work/thumbs/sol-logo.png" alt="" width={744} height={120} />
            <span className="sol-shot">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/work/thumbs/sol-redesign.webp" alt="" width={1200} height={1500} />
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="sol-panel" src="/work/thumbs/sol-panel.webp" alt="" width={455} height={326} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="sol-field" src="/work/thumbs/sol-field.webp" alt="" width={862} height={174} />
          </>
        ) : p.zovuThumb ? (
          <span className="zovu-thumb" aria-hidden="true">
            <svg className="zovu-mark" viewBox="0 0 69 80" fill="none">
              <path
                d="M41.2061 0.249261C41.9909 -0.354384 43.1258 0.206928 43.1249 1.19819L43.0998 30.3622C43.0998 30.4415 43.0914 30.5197 43.0761 30.5961L43.0664 35.8435L67.0813 17.3688C67.8659 16.7651 69.0008 17.3263 69 18.3175L68.975 47.4815C68.9746 47.8525 68.8024 48.2022 68.5087 48.4281L27.7941 79.7507C27.0093 80.3544 25.8742 79.7931 25.8751 78.8019L25.8951 55.3849L25.8631 44.2101L1.91873 62.631C1.13406 63.2347 -0.000841449 62.6735 4.68155e-07 61.6822L0.0249743 32.5182C0.0253953 32.1474 0.197567 31.7977 0.491256 31.5719L41.2061 0.249261Z"
                fill="white"
              />
            </svg>
            <span className="zovu-bar">
              <span />
            </span>
          </span>
        ) : p.peek ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="peek"
            src={p.peek.src}
            alt=""
            width={988}
            height={948}
            style={{ left: p.peek.left, top: p.peek.top, width: p.peek.width }}
          />
        ) : p.frame ? (
          <span className="frame-in" style={{ left: p.frame.left, top: p.frame.top }}>
            {p.frame.src && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.frame.src} alt="" width={1000} height={634} />
            )}
          </span>
        ) : p.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.thumbnail} alt="" width={1140} height={836} />
        ) : (
          <span className="ph">{p.inProgress ? "Work in progress" : "Thumbnail"}</span>
        )}
      </div>
      <div className="card-title">
        <span className="num">{String(index + 1).padStart(2, "0")}</span>
        <h3>{p.title}</h3>
        {p.inProgress ? <span className="status">In progress</span> : <span className="arrow" aria-hidden="true">→</span>}
      </div>
      <p className="card-sub">{p.subtitle}</p>
      <div className="card-tags">
        {p.tags.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </>
  );

  return p.href && !p.inProgress ? (
    <Link className="card" href={p.href}>
      {inner}
    </Link>
  ) : (
    <div className="card" aria-label={`${p.title}, in progress`}>
      {inner}
    </div>
  );
}

export default function Home() {
  return (
    <div className="wrap" id="top">
      <Header />
      <main>
        <div className="intro-row">
          <h1 className="intro">
            Vasili is a UX and Product Designer. With a background in <VisualArts /> he learned to look beyond the
            obvious, and pay attention to the details that shape digital experiences.
          </h1>
          <TypeIn />
          <span className="eyes" aria-hidden="true">
            <GooglyEyes />
          </span>
        </div>

        <section className="work" id="work" aria-labelledby="work-title">
          <h2 className="label" id="work-title">
            Selected work
          </h2>
          <div className="grid">
            {projects.map((p, i) => (
              <Card key={p.slug} p={p} index={i} />
            ))}
          </div>
        </section>

        <section className="playground" aria-labelledby="pg-title">
          <h2 className="label" id="pg-title">
            Playground
          </h2>
          <Playground />
        </section>
      </main>
      <Footer connect={false} top={false} />
    </div>
  );
}
