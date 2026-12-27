import type { ImageMetadata } from "astro";
import web from "@/assets/web.png";
import backend from "@/assets/backend.png";
import creator from "@/assets/creator.png";
import mobile from "@/assets/mobile.png";

export interface Service {
  title: string;
  icon: ImageMetadata;
}

export const services: Service[] = [
  { title: "AI Systems Engineering", icon: web },
  { title: "Efficient CPU Inference", icon: backend },
  { title: "Systems Architecture", icon: creator },
  { title: "Circuits and IoT", icon: mobile },
];
