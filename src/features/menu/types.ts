export interface MenuItem {
  id: string;
  name: string;
  description: string;
  priceNaira: number;
  /** Base name of the WebP files in public/images, e.g. "meat-pie" for meat-pie-400.webp */
  image: string;
  imageAlt: string;
  featured?: { label: string };
}
