import { BACKEND_URL } from "./backend";
import { fixCloudinaryURL, isBytescaleURL } from "./cloudinary";

/**
 * Modifica una URL para que sea utilizable en componentes img sin problemas de CORS
 * - Para imágenes de Bytescale, las devuelve directamente
 * - Para imágenes de Cloudinary (legacy), arregla la URL
 * - Para imágenes de localhost, usa el backend configurado
 * - Para otras imágenes, las devuelve tal cual
 */
export function getStrapiMediaUrl(
  url: string | null | undefined,
  fallback: string = "/placeholder.jpg",
): string {
  if (!url) return fallback;

  // Si es URL de Bytescale, devolver directamente
  if (isBytescaleURL(url)) {
    return url;
  }

  // Si es URL de Cloudinary (legacy), arreglarla
  if (url.includes("cloudinary")) {
    return fixCloudinaryURL(url);
  }

  const path = url.replace(/^https?:\/\/(?:localhost|127\.0\.0\.1):1337(?=\/uploads\/)/, "");
  return path.startsWith("/") && !path.startsWith("//") ? BACKEND_URL + path : path;
}
