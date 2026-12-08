import { EXPERIENCES, IMAGES, RESUME_URL } from '@/components/stitch/portfolio-data';
import IllustrationImage from './IllustrationImage';

export default function ExperienceSections() {
  return (
    <>
      {/* Section 4: Experience Intro */}
      <section
        id="experience"
        className="bg-ice-blue text-midnight-navy py-12 md:py-20 px-gutter-md md:px-0"
      >
        <div className="max-w-5xl mx-auto md:px-page-margin">
          <div className="max-w-3xl mx-auto mb-8 md:mb-12">
            <IllustrationImage
              src={IMAGES.companionsLineup.src}
              alt={IMAGES.companionsLineup.alt}
              width={IMAGES.companionsLineup.width}
              height={IMAGES.companionsLineup.height}
              sizes="(max-width: 768px) 100vw, 768px"
              className="w-full h-auto object-contain ink-on-light mx-auto"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-xl items-start max-w-4xl mx-auto">
            <div className="md:col-span-5">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-midnight-navy text-balance">
                4+ Years in Production
              </h2>
            </div>
            <div className="md:col-span-7 flex flex-col items-start gap-gutter-lg">
              <p className="font-body text-body-md text-midnight-navy text-pretty">
                Across enterprise product squads and web agencies, I&apos;ve
                turned complex business requirements into fast, accessible
                interfaces—working closely with backend, QA, and design teams
                from spec to production.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Where I've Built */}
      <section
        id="roles"
        className="bg-midnight-navy text-ice-blue py-14 md:py-20 px-gutter-md md:px-0"
      >
        <div className="max-w-5xl mx-auto md:px-page-margin">
          <div className="max-w-4xl mx-auto flex flex-col gap-gutter-lg md:gap-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b-2 border-ice-blue pb-gutter-lg">
              <div>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ice-blue text-balance">
                  Where I&apos;ve Built
                </h2>
                <p className="font-body text-body-md text-ice-blue text-pretty mt-gutter-xs">
                  Teams I&apos;ve joined and production code I&apos;ve shipped
                  along the way.
                </p>
              </div>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center rounded-full bg-chartreuse text-on-chartreuse border-2 border-midnight-navy px-6 py-2.5 font-label text-label-lg whitespace-nowrap transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 active:translate-y-0 self-start md:self-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chartreuse"
              >
                View Resume
              </a>
            </div>

            <div className="flex flex-col gap-gutter-md">
              {EXPERIENCES.map((exp) => (
                <article
                  key={`${exp.company}-${exp.period}`}
                  className="bg-midnight-navy border-2 border-ice-blue rounded-[24px] p-5 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-start"
                >
                  <div className="md:col-span-5 flex flex-col gap-1">
                    <span className="font-label text-label-sm text-ice-blue/65 tracking-wider tabular-nums">
                      {exp.period}
                    </span>
                    <h3 className="font-headline text-title-md text-ice-blue">
                      {exp.company}
                    </h3>
                    <span className="font-body text-body-sm text-ice-blue/80">
                      {exp.role}
                    </span>
                  </div>
                  <div className="md:col-span-7 flex flex-col gap-gutter-md">
                    <p className="font-body text-body-md text-ice-blue/90 text-pretty">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-gutter-xs">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="font-label text-label-sm px-3 py-1 rounded-full border border-ice-blue/60 text-ice-blue/90 whitespace-nowrap"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
