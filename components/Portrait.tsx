import Image from 'next/image';
import { siteConfig } from '@/data/site';

/** Christian's photo. The file is already cropped to 1003×1254, the same ratio as the frame, so it is never stretched. */
export function Portrait({ sizes }: { sizes: string }) {
  return (
    <div className="portrait">
      <Image src="/christian-dambrosio.webp" alt={siteConfig.name} width={1003} height={1254} sizes={sizes} />
    </div>
  );
}
