import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(amount);
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(date));
}

export function getYouTubeEmbed(url: string) {
  const match =
    url.match(/(?:v=|youtu\.be\/)([^&?/]+)/) ||
    url.match(/youtube\.com\/shorts\/([^?&/]+)/);

  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export function getVimeoEmbed(url: string) {
  const match = url.match(/vimeo\.com\/(\d+)/);
  return match ? `https://player.vimeo.com/video/${match[1]}` : null;
}

export function getVideoEmbedUrl(url: string) {
  return getYouTubeEmbed(url) || getVimeoEmbed(url);
}

export function isExternalVideo(url: string) {
  return /(youtube\.com|youtu\.be|vimeo\.com)/i.test(url);
}

