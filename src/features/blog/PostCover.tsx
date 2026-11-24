import { photoDimensions } from '../../data/photo-frames';

export function PostCover({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="my-8">
      <img
        src={src}
        alt={alt}
        {...photoDimensions(src)}
        className="block h-auto max-h-[min(70svh,40rem)] w-auto max-w-full"
      />
    </figure>
  );
}
