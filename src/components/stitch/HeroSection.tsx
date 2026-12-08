import { IMAGES } from '@/components/stitch/portfolio-data';
import IllustrationImage from './IllustrationImage';

export default function HeroSection() {
  return (
    <section
      aria-label="Frontend Developer — Giffari Zakawaly"
      className="bg-midnight-navy text-ice-blue max-w-5xl mx-auto px-gutter-md md:px-page-margin pt-6 pb-12 md:pt-10 md:pb-16 text-center"
    >
      <h1 className="sr-only">Giffari Zakawaly — Frontend Developer</h1>

      <div className="w-full max-w-4xl mx-auto">
        <IllustrationImage
          src={IMAGES.hero.src}
          alt={IMAGES.hero.alt}
          width={IMAGES.hero.width}
          height={IMAGES.hero.height}
          priority
          sizes="(max-width: 768px) 100vw, 896px"
          className="w-full h-auto object-contain mx-auto mix-blend-lighten"
        />
      </div>

      <div className="mt-gutter-md flex flex-col items-center gap-gutter-md md:gap-gutter-lg">
        <p className="font-body text-body-md md:text-body-lg text-ice-blue max-w-2xl text-pretty">
          I&apos;m Giff—a Frontend Developer with 4+ years turning complex product
          requirements into fast, maintainable web interfaces.
        </p>

        <div className="flex items-center justify-center">
          <a
            href="#projects"
            className="inline-flex items-center justify-center rounded-full bg-chartreuse text-on-chartreuse border-2 border-midnight-navy px-6 py-2.5 font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 active:translate-y-0 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chartreuse"
          >
            View Projects
          </a>
        </div>
      </div>
    </section>
  );
}
