import { IMAGES } from '@/components/stitch/portfolio-data';
import IllustrationImage from './IllustrationImage';

export default function StorySection() {
  return (
    <section
      id="story"
      className="bg-ice-blue text-midnight-navy py-12 md:py-16 px-gutter-md md:px-0"
    >
      <div className="max-w-5xl mx-auto md:px-page-margin">
        <div className="max-w-xl mx-auto mb-8 md:mb-12">
          <IllustrationImage
            src={IMAGES.introReadableCode.src}
            alt={IMAGES.introReadableCode.alt}
            width={IMAGES.introReadableCode.width}
            height={IMAGES.introReadableCode.height}
            sizes="(max-width: 768px) 100vw, 576px"
            className="w-full h-auto object-contain ink-on-light mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md md:gap-gutter-xl items-start max-w-4xl mx-auto">
          <div className="md:col-span-5">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-midnight-navy text-balance">
              Readable code is not optional.
            </h2>
          </div>
          <div className="md:col-span-7 flex flex-col items-start gap-gutter-lg">
            <p className="font-body text-body-md text-midnight-navy text-pretty">
              I&apos;m Giffari Zakawaly, a Frontend Developer who cares as much
              about the architecture under the hood as the pixels on screen. From
              enterprise platforms at Astra Graphia to personal web builds, I
              structure clean, predictable interfaces that teams can ship, scale,
              and revisit without friction.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
