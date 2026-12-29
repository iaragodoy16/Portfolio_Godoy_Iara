import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { useIsMobile } from "@/hooks/use-mobile";
import { MIN_SHEETS, owner, projects, type Plate, type Project, type Spread } from "@/lib/projects";
import { cn } from "@/lib/utils";

const TURN_MS = 900;
const pad = (n: number) => String(n).padStart(2, "0");

function Label({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "text-[2.8cqw] font-normal uppercase tracking-[0.2em] text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

function CoverPage() {
  return (
    <div className="flex h-full flex-col justify-between p-[10cqw]">
      <div className="flex items-baseline justify-between">
        <Label>Portfolio</Label>
        <Label>{owner.year}</Label>
      </div>
      <div className="flex flex-col items-center text-center">
        <div className="mb-[7cqw] h-px w-[14cqw] bg-foreground" />
        <h1 className="text-[8.5cqw] leading-[1.15] font-bold tracking-tight text-balance">
          Portfolio
          <br />
          {owner.name}
        </h1>
        <p className="mt-[4cqw] text-[4.2cqw] font-normal text-muted-foreground">{owner.role}</p>
      </div>
      <div className="flex justify-end">
        <Label>{pad(projects.length)} proyectos</Label>
      </div>
    </div>
  );
}

function ProjectInfoPage({ project, index, pageNo }: { project: Project; index: number; pageNo: number }) {
  const meta = [
    ["Materia", project.course],
    ["Programa", project.program],
    ["Lugar", project.location],
    ["Superficie", project.area],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  if (project.intro) {
    return (
      <div className="flex h-full flex-col p-[9cqw]">
        <div className="flex items-baseline justify-between">
          <Label>
            Proyecto <span className="text-mark">{pad(index + 1)}</span>
          </Label>
          <Label>{project.year}</Label>
        </div>
        <div className="mt-[5cqw]">
          <p className="text-[13cqw] leading-none font-extralight text-border">{pad(index + 1)}</p>
          <h2 className="mt-[4cqw] text-[6.4cqw] leading-[1.15] font-bold tracking-tight">
            {project.title}
          </h2>
          <p className="mt-[2.5cqw] text-[4cqw] font-normal text-muted-foreground">
            {project.location}
          </p>
        </div>
        <p className="mt-auto text-[3cqw] font-normal text-muted-foreground">{pad(pageNo)}</p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col p-[9cqw]">
      <div className="flex items-baseline justify-between">
        <Label>
          Proyecto <span className="text-mark">{pad(index + 1)}</span>
        </Label>
        <Label>{project.year}</Label>
      </div>

      <div className="mt-[5cqw]">
        <p className="text-[13cqw] leading-none font-extralight text-border">{pad(index + 1)}</p>
        <h2 className="mt-[4cqw] text-[7.5cqw] leading-[1.1] font-bold tracking-tight">
          {project.title}
        </h2>
      </div>

      <p className="mt-[5cqw] mb-[4cqw] text-[3.3cqw] leading-[1.6] font-normal text-foreground/85">
        {project.description}
      </p>

      <dl className="mt-auto border-t border-border">
        {meta.map(([term, value]) => (
          <div
            key={term}
            className="grid grid-cols-[26cqw_minmax(0,1fr)] items-baseline border-b border-border py-[1.7cqw]"
          >
            <dt>
              <Label>{term}</Label>
            </dt>
            <dd className="text-[3.3cqw] font-normal">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-[5cqw] text-[3cqw] font-normal text-muted-foreground">{pad(pageNo)}</p>
    </div>
  );
}

function ProjectImagePage({ project, index, pageNo }: { project: Project; index: number; pageNo: number }) {
  const alt = project.caption ? `${project.title}: ${project.caption}` : project.title;

  if (project.intro) {
    return (
      <div className="flex h-full flex-col p-[9cqw]">
        <div className="flex min-h-0 flex-1 flex-col items-end justify-end">
          {project.image && (
            <img
              src={project.image}
              alt={alt}
              width={project.imageSize?.width ?? 1152}
              height={project.imageSize?.height ?? 1440}
              loading={index === 0 ? "eager" : "lazy"}
              className="h-auto w-[68%] object-contain mix-blend-multiply"
            />
          )}
          <p className="mt-[4cqw] w-[92%] text-right text-[3cqw] leading-[1.6] font-normal text-foreground/85">
            {project.intro}
          </p>
        </div>
        <p className="mt-[5cqw] text-right text-[3cqw] font-normal text-muted-foreground">
          {pad(pageNo)}
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col p-[9cqw]">
      <div className="min-h-0 flex-1 overflow-hidden bg-muted">
        <img
          src={project.image}
          alt={alt}
          width={1152}
          height={1440}
          loading={index === 0 ? "eager" : "lazy"}
          className="size-full object-cover"
        />
      </div>
      <div className="mt-[5cqw] flex items-baseline justify-between gap-[4cqw]">
        <p className="min-w-0 text-[3cqw] font-normal text-muted-foreground">{project.caption}</p>
        <p className="shrink-0 text-[3cqw] font-normal text-muted-foreground">{pad(pageNo)}</p>
      </div>
    </div>
  );
}

function FullPlatePage({ plate }: { plate: Plate }) {
  return (
    <img
      src={plate.src}
      alt={plate.alt}
      width={plate.width}
      height={plate.height}
      loading="lazy"
      className="size-full object-cover"
    />
  );
}

function PlateColumnPage({ plates }: { plates: Plate[] }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-[14cqw] py-[9cqw]">
      {plates.map((plate, i) => (
        <img
          key={plate.src}
          src={plate.src}
          alt={plate.alt}
          width={plate.width}
          height={plate.height}
          loading="lazy"
          className={cn("h-auto object-contain mix-blend-multiply", i === 0 ? "w-[74%]" : "w-[60%]")}
        />
      ))}
    </div>
  );
}

// One half of an image that runs across both pages: the image is laid out at spread width and
// each page shows its own side of it.
function WideHalfPage({
  spread,
  side,
}: {
  spread: Extract<Spread, { wide: Plate }>;
  side: "left" | "right";
}) {
  const { wide, caption, bleed } = spread;
  return (
    <div className="relative h-full overflow-hidden">
      <div
        className={cn(
          "absolute inset-y-0 flex w-[200%] flex-col justify-center",
          side === "left" ? "left-0" : "right-0",
          !bleed && "px-[8cqw]",
        )}
      >
        <img
          src={wide.src}
          alt={side === "left" ? wide.alt : ""}
          width={wide.width}
          height={wide.height}
          loading="lazy"
          className={cn("mix-blend-multiply", bleed ? "size-full object-contain" : "h-auto w-full")}
        />
        {caption && (
          <p
            className={cn(
              "mt-[3cqw] text-[3cqw] font-normal text-foreground/85",
              side === "right" && "invisible",
            )}
          >
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}

function EndPage() {
  return (
    <div className="flex h-full flex-col items-center justify-center p-[10cqw] text-center">
      <p className="text-[8.5cqw] leading-[1.15] font-bold tracking-tight">Gracias por ver</p>
      <p className="mt-[4cqw] text-[4.2cqw] font-normal text-muted-foreground">{owner.name}</p>
    </div>
  );
}

export function Book() {
  const isMobile = useIsMobile();
  // `page` is the index of the face in view: 0 is the cover, then two faces per project, then the back cover.
  const [page, setPage] = useState(0);
  const [turning, setTurning] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Faces in reading order, and for each one the project it belongs to (null for cover and end).
  const faces: ReactNode[] = [<CoverPage key="cover" />];
  const faceProject: (number | null)[] = [null];
  projects.forEach((project, index) => {
    const start = faces.length;
    faces.push(
      <ProjectInfoPage key={`info-${index}`} project={project} index={index} pageNo={start} />,
      <ProjectImagePage key={`image-${index}`} project={project} index={index} pageNo={start + 1} />,
    );
    project.extraSpreads?.forEach((spread, s) => {
      if ("wide" in spread) {
        faces.push(
          <WideHalfPage key={`extra-${index}-${s}-left`} spread={spread} side="left" />,
          <WideHalfPage key={`extra-${index}-${s}-right`} spread={spread} side="right" />,
        );
      } else {
        faces.push(
          <FullPlatePage key={`extra-${index}-${s}-left`} plate={spread.left} />,
          <PlateColumnPage key={`extra-${index}-${s}-right`} plates={spread.right} />,
        );
      }
    });
    while (faceProject.length < faces.length) faceProject.push(index);
  });
  // Blank pages keep the book at its minimum thickness; the end page always closes the last sheet.
  while (faces.length + 1 < MIN_SHEETS * 2) {
    faces.push(<div key={`blank-${faces.length}`} className="h-full" />);
    faceProject.push(null);
  }
  faces.push(<EndPage key="end" />);
  faceProject.push(null);

  const lastPage = faces.length - 1;
  const sheetCount = faces.length / 2;
  const flipped = Math.ceil(page / 2);

  const goTo = useCallback(
    (target: number) => {
      const next = Math.max(0, Math.min(lastPage, target));
      const nextFlipped = Math.ceil(next / 2);
      if (nextFlipped !== flipped) {
        // Keep the sheet that is turning above the rest until it lands.
        setTurning(Math.min(nextFlipped, flipped));
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setTurning(null), TURN_MS);
      }
      setPage(next);
    },
    [flipped, lastPage],
  );

  // Phones show one page at a time; wider screens show the open spread and turn a whole sheet.
  const next = useCallback(
    () => goTo(isMobile ? page + 1 : flipped * 2 + 1),
    [goTo, isMobile, page, flipped],
  );
  const prev = useCallback(
    () => goTo(isMobile ? page - 1 : (flipped - 1) * 2),
    [goTo, isMobile, page, flipped],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const atStart = page === 0;
  const atEnd = isMobile ? page === lastPage : flipped === sheetCount;

  // Slide the book so the closed cover, the open spread or the single phone page sits centred.
  const shift = isMobile
    ? page % 2 === 0
      ? "-25%"
      : "25%"
    : flipped === 0
      ? "-25%"
      : flipped === sheetCount
        ? "25%"
        : "0%";

  const isVisible = (faceIndex: number) =>
    isMobile ? faceIndex === page : faceIndex === flipped * 2 - 1 || faceIndex === flipped * 2;

  const projectIndex = faceProject[isMobile ? page : flipped * 2 - 1] ?? null;
  const status =
    flipped === 0
      ? "Tapa"
      : (!isMobile && flipped === sheetCount) || page === lastPage
        ? "Contratapa"
        : projectIndex === null
          ? "Hoja en blanco"
          : `${pad(projectIndex + 1)} / ${pad(projects.length)} — ${projects[projectIndex]?.title ?? ""}`;

  return (
    <div className="flex w-full flex-col items-center">
      <div className="book-stage flex w-full justify-center overflow-hidden pt-10 pb-16">
        <div
          className="book-shift relative aspect-[3/2] shrink-0"
          style={{ transform: `translateX(${shift})` }}
        >
          <div
            aria-hidden
            className="book-shadow absolute inset-y-0 shadow-book"
            style={{
              left: flipped === 0 ? "50%" : "0%",
              right: flipped === sheetCount ? "50%" : "0%",
            }}
          />
          {Array.from({ length: sheetCount }, (_, i) => {
            const isFlipped = i < flipped;
            const zIndex = turning === i ? sheetCount + 1 : isFlipped ? i + 1 : sheetCount - i;
            return (
              <div
                key={i}
                className="book-sheet absolute top-0 left-1/2 h-full w-1/2"
                style={{ transform: `rotateY(${isFlipped ? -180 : 0}deg)`, zIndex }}
              >
                <div
                  className="book-face @container absolute inset-0 cursor-pointer overflow-hidden border border-l-0 border-border bg-paper"
                  aria-hidden={!isVisible(i * 2)}
                  onClick={next}
                >
                  {faces[i * 2]}
                </div>
                <div
                  className="book-face @container absolute inset-0 cursor-pointer overflow-hidden border border-r-0 border-border bg-paper"
                  style={{ transform: "rotateY(180deg)" }}
                  aria-hidden={!isVisible(i * 2 + 1)}
                  onClick={isMobile ? next : prev}
                >
                  {faces[i * 2 + 1]}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <nav
        aria-label="Pasar hojas"
        className="-mt-4 grid w-full max-w-md grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-6"
      >
        <button
          type="button"
          onClick={prev}
          disabled={atStart}
          aria-label="Hoja anterior"
          className="flex size-11 items-center justify-center rounded-full border border-border transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-30 disabled:hover:border-border"
        >
          <ArrowLeft className="size-4" strokeWidth={1.25} />
        </button>
        <p
          aria-live="polite"
          data-testid="book-status"
          className="truncate text-center text-xs font-normal uppercase tracking-[0.25em] text-muted-foreground"
        >
          {status}
        </p>
        <button
          type="button"
          onClick={next}
          disabled={atEnd}
          aria-label="Hoja siguiente"
          className="flex size-11 items-center justify-center rounded-full border border-border transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-30 disabled:hover:border-border"
        >
          <ArrowRight className="size-4" strokeWidth={1.25} />
        </button>
      </nav>
      <p className="mt-5 text-xs font-normal text-muted-foreground">
        Tocá una hoja o usá las flechas para pasar de página
      </p>
    </div>
  );
}
