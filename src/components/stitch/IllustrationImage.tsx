import Image from 'next/image';

interface BaseProps {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

type IllustrationImageProps = BaseProps &
  (
    | { fill: true; width?: number; height?: number }
    | { fill?: false; width: number; height: number }
  );

export default function IllustrationImage(props: IllustrationImageProps) {
  const { src, alt, sizes, priority = false, className = '' } = props;

  if (props.fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes || '100vw'}
        priority={priority}
        className={className}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={props.width}
      height={props.height}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
