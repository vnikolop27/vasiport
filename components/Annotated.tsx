/* eslint-disable @next/next/no-img-element */

// An image on a gray panel with black callouts linked to points on the image
// by dotted leader lines, in the style of the annotated SoL form.
//
// Every coordinate is a percentage:
// - `ax` / `ay` are the anchor point inside the image (0–100 of its width/height)
// - `y` is the vertical centre of the callout on the panel (0–100 of panel height)

export type Note = {
  side: "left" | "right";
  y: number;
  ax: number;
  ay: number;
  text: string;
  tag?: string;
};

type Props = {
  src: string;
  alt: string;
  w: number;
  h: number;
  /** panel width / height */
  ratio: number;
  /** image position on the panel, in % of panel width */
  imgLeft: number;
  imgWidth: number;
  notes: Note[];
  label?: string;
  caption?: string;
};

const GAP = 3;

export default function Annotated({ src, alt, w, h, ratio, imgLeft, imgWidth, notes, label, caption }: Props) {
  const imgH = (imgWidth * ratio * h) / w;
  const top = (100 - imgH) / 2;
  const leftEnd = imgLeft - GAP;
  const rightStart = imgLeft + imgWidth + GAP;

  return (
    <figure className="ann">
      <div className="ann-stage" style={{ aspectRatio: `${ratio} / 1` }}>
        {label && <span className="ann-label mono">{label}</span>}
        <img
          className="ann-img"
          src={src}
          alt={alt}
          width={w}
          height={h}
          loading="lazy"
          style={{ left: `${imgLeft}%`, top: `${top}%`, width: `${imgWidth}%` }}
        />
        <svg className="ann-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {notes.map((n, i) => {
            const x1 = imgLeft + (imgWidth * n.ax) / 100;
            const y1 = top + (imgH * n.ay) / 100;
            const x2 = n.side === "left" ? leftEnd : rightStart;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={n.y} vectorEffect="non-scaling-stroke" />;
          })}
        </svg>
        {notes.map((n, i) => (
          <span
            key={`d${i}`}
            className="ann-dot"
            aria-hidden="true"
            style={{ left: `${imgLeft + (imgWidth * n.ax) / 100}%`, top: `${top + (imgH * n.ay) / 100}%` }}
          />
        ))}
        {notes.map((n, i) => (
          <div
            key={`n${i}`}
            className={`ann-note ${n.side}`}
            style={
              n.side === "left"
                ? { right: `${100 - leftEnd}%`, width: `${leftEnd - 1.5}%`, top: `${n.y}%` }
                : { left: `${rightStart}%`, width: `${98.5 - rightStart}%`, top: `${n.y}%` }
            }
          >
            <p>
              {n.tag && <em>{n.tag}</em>}
              {n.text}
            </p>
          </div>
        ))}
      </div>
      {caption && <figcaption className="mono">{caption}</figcaption>}
    </figure>
  );
}
