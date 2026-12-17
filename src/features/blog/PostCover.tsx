import { PhotoFrame } from '../../components/ui/PhotoFrame';
import { isBrandImage, photoDimensions } from '../../data/photo-frames';

export function PostCover({ src, alt }: { src: string; alt: string }) {
  const image = (
    <img
      src={src}
      alt={alt}
      {...photoDimensions(src)}
      className="block h-auto max-h-[min(70svh,40rem)] w-auto max-w-full"
    />
  );
  return (
    <figure className="my-8">
      {isBrandImage(src) ? (
        image
      ) : (
        <PhotoFrame className="w-fit max-w-full">{image}</PhotoFrame>
      )}
    </figure>
  );
}
