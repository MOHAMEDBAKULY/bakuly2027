"use client";

import { ClockCard, TalksCard } from "./about-cards";
import { usePortfolio } from "./break-ui-provider";
import { BooksShelf } from "./books-shelf";
import { BrandLogos } from "./brand-logos";
import { ContactLinks } from "./contact-links";
import { VisitorPill } from "./visitor-pill";
import { HeroCursorTip } from "./hero-cursor-tip";
import { ParticleText } from "./particle-text";
import { PhotoSlider } from "./photo-slider";
import { Label, cardBase } from "./ui";
import { PreviewCard } from "./work-card";

export function Intro() {
  const { profile, currentWork, experiments, works, showcases } = usePortfolio();
  const heroProduct = works.find((work) => work.slug === "product-ui-01") ?? works[0];
  const heroVisuals = {
    poster: works.find((work) => work.slug === "builderspace-branding") ?? works[0],
    fotoally: works.find((work) => work.slug === "fotoally-visuals") ?? works[0],
    audread: works.find((work) => work.slug === "audread-visuals") ?? works[0],
  };
  const hasHero = Boolean(heroProduct && heroVisuals.poster && heroVisuals.fotoally && heroVisuals.audread);
  const hospital = showcases["product-ui-01"];
  const magazine = showcases["builderspace-branding"];
  const tijarah = showcases["fotoally-visuals"];
  const audread = showcases["audread-visuals"];

  return (
    <section aria-labelledby="identity" className="grid gap-3 pt-3 md:pt-4 lg:grid-cols-12 lg:gap-4">
      <HeroCursorTip />
      <div className="flex min-w-0 flex-col gap-3 lg:col-span-4 lg:gap-4">
        <article className={`${cardBase} flex flex-1 flex-col gap-5 p-5`}>
          <div className="flex flex-col gap-2">
            <h1 id="identity" className="text-3xl font-medium tracking-[-0.02em] text-fg md:text-4xl">
              {profile.name}
            </h1>
            <ParticleText text={profile.positioning} />
            <p className="text-xs text-label">{profile.role}</p>
            {/* Reserves Inter's measured line count per width (see .intro-bio) so the font swap can't push the grid down. */}
            <p className="intro-bio text-sm text-body">{profile.bio}</p>
          </div>

          <div className="flex flex-col gap-2">
            <Label>Current work</Label>
            {currentWork.length === 0 ? (
              <p className="text-sm text-label">No current work yet</p>
            ) : (
            <ul className="flex flex-col divide-y divide-line rounded-xl border border-line bg-inner text-sm">
              {currentWork.map((c) => (
                <li key={c.name} className="flex min-h-9 min-w-0 items-center justify-between gap-3 px-3">
                  <span title={c.name} className="min-w-0 truncate text-fg">
                    {c.name}
                  </span>
                  {c.note ? (
                    <span title={c.note} className="max-w-[46%] shrink-0 truncate text-xs text-label">
                      {c.note}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label>Experiments</Label>
            {experiments.length === 0 ? (
              <p className="text-sm text-label">No experiments yet</p>
            ) : (
            <ul className="flex flex-col divide-y divide-line rounded-xl border border-line bg-inner text-sm">
              {experiments.map((x, i) => (
                <li key={x.name}>
                  <a
                    href={x.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`pressable flex min-h-10 min-w-0 items-center justify-between gap-3 px-3 text-fg hover:bg-hover lg:min-h-9 ${i === 0 ? "rounded-t-[11px]" : ""} ${i === experiments.length - 1 ? "rounded-b-[11px]" : ""}`}
                  >
                    <span title={x.name} className="min-w-0 truncate">
                      {x.name}
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5 text-xs text-label">
                      {x.status ? <span title={x.status}>{x.status}</span> : null}
                      <span aria-hidden="true" className="text-micro">
                        ↗
                      </span>
                    </span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
            )}
          </div>

          <div className="mt-auto flex flex-col gap-2">
            <span className="h-px bg-line" aria-hidden="true" />
            <ContactLinks variant="card" end={<VisitorPill />} />
          </div>
        </article>

        <BrandLogos />
      </div>

      <div className="grid min-w-0 grid-cols-2 gap-3 lg:col-span-8 lg:grid-cols-4 lg:grid-rows-[minmax(0,1fr)_minmax(0,0.75fr)_auto] lg:gap-4">
        <h2 className="sr-only">Selected work</h2>
        {hasHero && heroProduct && heroVisuals.poster && heroVisuals.fotoally && heroVisuals.audread ? (
          <>
            <PreviewCard
              work={heroProduct}
          image={{
            src: hospital?.image.src ?? "/hero/product-ui-showcase.webp",
            alt: hospital?.image.alt ?? "Three mobile health records screens for records home, lab result, and sharing and access",
            width: hospital?.image.width ?? 1440,
            height: hospital?.image.height ?? 1005,
            fit: "object-contain object-center",
            background: hospital?.image.background ?? "#e9eaee",
          }}
          tipAction="View Project"
          tipName="Hospital System"
          mediaClass="aspect-[16/10] sm:aspect-[2/1]"
          priority
          className="col-span-2 lg:col-span-3"
        />
        <PreviewCard
          work={heroVisuals.poster}
          image={{
            src: magazine?.image.src ?? "/hero/builderspace-year-one.webp",
            alt: magazine?.image.alt ?? "Builders Space Year One magazine cover",
            width: magazine?.image.width ?? 1000,
            height: magazine?.image.height ?? 1415,
            fit: "object-cover object-center lg:object-contain",
            background: magazine?.image.background ?? "#f5c208",
          }}
          tipAction="Read"
          tipName="Magazine"
          fill
          className="row-span-2 lg:row-span-1"
        />
        <PreviewCard
          work={heroVisuals.fotoally}
          image={{
            src: tijarah?.image.src ?? "/hero/tijarahub-wallet.webp",
            alt: tijarah?.image.alt ?? "TijaraHub Wallet trading dashboard UI",
            width: tijarah?.image.width ?? 1600,
            height: tijarah?.image.height ?? 1301,
            fit: "object-cover object-top",
            background: tijarah?.image.background ?? "#0a0a0a",
          }}
          tipAction="View Project"
          tipName="Tijarah Hub"
          mediaClass="aspect-[4/3] sm:aspect-[16/10]"
          className="lg:col-span-2"
        />
        <PreviewCard
          work={heroVisuals.audread}
          image={{
            src: audread?.image.src ?? "/hero/audread-icons.webp",
            alt: audread?.image.alt ?? "Six Audread mascot app icon variants",
            width: audread?.image.width ?? 960,
            height: audread?.image.height ?? 960,
            fit: "object-cover object-center",
            background: audread?.image.background ?? "#f4f5f7",
          }}
          tipAction="View Project"
          tipName="Audread"
          mediaClass="aspect-[4/3] sm:aspect-[16/10]"
            />
          </>
        ) : (
          <p className="col-span-2 text-sm text-label lg:col-span-4">No selected work yet</p>
        )}
        <ClockCard className="col-span-2 lg:col-span-1" />
        <PhotoSlider className="col-span-2 md:col-span-1 lg:col-span-2" />
        <div className="col-span-2 flex flex-col gap-3 md:col-span-1 lg:col-span-2 lg:gap-4">
          <BooksShelf />
          <TalksCard />
        </div>
      </div>
    </section>
  );
}
