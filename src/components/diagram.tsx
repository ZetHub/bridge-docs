export function Diagram(props: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="not-prose my-6">
      <div className="overflow-x-auto rounded-xl border border-fd-border bg-white p-4">
        {/* biome-ignore lint/performance/noImgElement: static diagram, no optimization needed */}
        <img src={props.src} alt={props.alt} className="mx-auto h-auto" />
      </div>
      {props.caption ? (
        <figcaption className="mt-2 text-center text-sm text-fd-muted-foreground">
          {props.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
