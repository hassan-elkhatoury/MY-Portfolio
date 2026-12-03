import Image, { type ImageProps, type StaticImageData } from "next/image"
import interviewAi from "@/public/images/projects/interview-ai.png"
import qtMessenger from "@/public/images/projects/qt-messenger.webp"
import mongoShardLab from "@/public/images/projects/MongoShardLab.webp"
import can2025 from "@/public/images/projects/can-2025.png"
import modeyaStorefront from "@/public/images/projects/modeya-storefront.webp"
import ecommerce from "@/public/images/projects/ecommerce.webp"
import studentManagement from "@/public/images/projects/student-management.webp"
import arabelaStorefrontEn from "@/public/images/projects/arabela-storefront-en.jpg"
import oracle from "@/public/images/logos/oracle.png"
import ibm from "@/public/images/logos/ibm.png"
import upenn from "@/public/images/logos/upenn.webp"
import coursera from "@/public/images/logos/coursera.png"
import udemy from "@/public/images/logos/udemy.png"
import skillup from "@/public/images/logos/skillup.png"

const media: Record<string, StaticImageData> = {
  "/images/projects/interview-ai.png": interviewAi,
  "/images/projects/qt-messenger.webp": qtMessenger,
  "/images/projects/MongoShardLab.webp": mongoShardLab,
  "/images/projects/can-2025.png": can2025,
  "/images/projects/modeya-storefront.webp": modeyaStorefront,
  "/images/projects/ecommerce.webp": ecommerce,
  "/images/projects/student-management.webp": studentManagement,
  "/images/projects/arabela-storefront-en.jpg": arabelaStorefrontEn,
  "/images/logos/oracle.png": oracle,
  "/images/logos/ibm.png": ibm,
  "/images/logos/upenn.webp": upenn,
  "/images/logos/coursera.png": coursera,
  "/images/logos/udemy.png": udemy,
  "/images/logos/skillup.png": skillup,
}

// Bundled photos carry intrinsic dimensions and a build-time blur preview.
export function PortfolioImage({ src, alt, ...props }: Omit<ImageProps, "src"> & { src: string }) {
  const photo = media[src]
  return <Image {...props} alt={alt} src={photo ?? src} placeholder={photo ? "blur" : "empty"} loading="lazy" />
}
