import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { PillButton } from "@/components/ui/PillButton";
import { photos, type Photo } from "@/content/images";

/*
 * "A look inside our classroom" (Main.dc.html "CLASSROOM"): photo mosaic, then
 * the gallery teaser with four fanned polaroids that spread on hover.
 */
type Tile = { photo: Photo; className: string; sizes: string; position?: string; label?: { text: string; className: string } };

const tiles: readonly Tile[] = [
  {
    photo: photos.selfie,
    className: "col-[1/8] row-[1/4] rounded-lg",
    sizes: "(max-width: 899px) 100vw, 640px",
    label: { text: "our Brain Yoga family", className: "left-5 bottom-[18px] rotate-[-2deg] bg-white" },
  },
  {
    photo: photos.abacusKid,
    className: "col-[8/11] row-[1/3] rounded-sm",
    sizes: "(max-width: 899px) 50vw, 270px",
    position: "50% 25%",
  },
  { photo: photos.achievers, className: "col-[11/13] row-[1/3] rounded-sm", sizes: "(max-width: 899px) 50vw, 180px" },
  {
    photo: photos.stage,
    className: "col-[8/13] row-[3/4] rounded-sm",
    sizes: "(max-width: 899px) 50vw, 460px",
    label: { text: "Olympiad day!", className: "right-4 bottom-3.5 rotate-[2deg] bg-butter" },
  },
];

const polaroids = [
  { photo: photos.classroom1, cls: "p1", position: "50% 50%" },
  { photo: photos.olympiadGroup, cls: "p2", position: "50% 50%" },
  { photo: photos.abacusClass, cls: "p3", position: "50% 30%" },
] as const;

export function Classroom() {
  return (
    <section aria-labelledby="class-h" className="px-(--gutter) pb-(--section-y) max-md:pb-20">
      <div className="mx-auto max-w-site">
        <SectionHeading id="class-h" className="mb-8 max-w-[640px]">
          A look inside our classroom
        </SectionHeading>

        <div className="grid auto-rows-[170px] grid-cols-12 gap-3.5 max-md:auto-rows-[160px] max-md:grid-cols-2">
          {tiles.map(({ photo, className, sizes, position, label }) => (
            <div key={photo.src} className={`relative overflow-hidden ${className} max-md:col-auto max-md:row-auto`}>
              <Image
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                sizes={sizes}
                className="size-full object-cover"
                style={position ? { objectPosition: position } : undefined}
              />
              {label && (
                <span
                  aria-hidden="true"
                  className={`absolute rounded-[12px] px-3 py-1 font-hand text-xl whitespace-nowrap max-md:bottom-2 max-md:px-2 max-md:py-0.5 max-md:text-[15px] max-sm:px-1.5 max-sm:text-[13px] ${label.className} ${label.className.includes("left") ? "max-md:left-2 max-sm:left-1.5" : "max-md:right-2 max-sm:right-1.5"}`}
                >
                  {label.text}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="mt-[18px] flex flex-wrap items-center gap-x-10 gap-y-6 rounded-md bg-lavender-50 py-[22px] pr-8 pl-7 max-sm:px-5">
          <Link href="/gallery" aria-label="Open the gallery" className="fan relative block h-[168px] w-[284px] flex-none">
            {polaroids.map(({ photo, cls, position }) => (
              <span key={cls} className={`pol ${cls}`}>
                <Image
                  src={photo.src}
                  width={photo.width}
                  height={photo.height}
                  alt=""
                  sizes="106px"
                  className="block h-[104px] w-full object-cover"
                  style={{ objectPosition: position }}
                />
              </span>
            ))}
            <span className="pol p4 bg-ink!">
              <span className="grid h-[104px] place-items-center text-center text-white">
                <span>
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="var(--coral)" aria-hidden="true" className="mx-auto">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <span className="mt-0.5 block text-sm font-bold">5 videos</span>
                </span>
              </span>
            </span>
          </Link>
          <div className="min-w-0 flex-[1_1_300px]">
            <h3 className="text-[30px] leading-[1.1] font-extrabold tracking-[-0.8px] max-sm:text-[26px]">
              There’s a lot more in the gallery
            </h3>
            <p className="mt-2 mb-0 max-w-[460px] text-[17px] leading-normal text-text">
              Olympiad days, prize distributions and everyday moments in class: more than 20 photos and 5 short videos.
            </p>
          </div>
          <div className="grid justify-items-center gap-1.5">
            <PillButton href="/gallery">Explore the gallery</PillButton>
            <span aria-hidden="true" className="rotate-[-2deg] font-hand text-[19px] text-focus">
              see us in action!
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
