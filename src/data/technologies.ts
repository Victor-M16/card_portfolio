import type { ImageMetadata } from "astro";
import html from "@/assets/tech/html.png";
import docker from "@/assets/tech/docker.png";
import django from "@/assets/tech/django.png";
import python from "@/assets/tech/python.png";
import typescript from "@/assets/tech/typescript.png";
import reactjs from "@/assets/tech/reactjs.png";
import tailwind from "@/assets/tech/tailwind.png";
import git from "@/assets/tech/git.png";
import postgresql from "@/assets/tech/postgresql.png";
import csharp from "@/assets/tech/csharp.png";
import nextjs from "@/assets/tech/nextjs.png";

import pytorch from "@/assets/tech/pytorch.svg";
import cuda from "@/assets/tech/cuda.svg";
import kubernetes from "@/assets/tech/kubernetes.svg";
import linux from "@/assets/tech/linux.svg";
import fastapi from "@/assets/tech/fastapi.svg";
import redis from "@/assets/tech/redis.svg";
import cplusplus from "@/assets/tech/cplusplus.svg";

export interface Technology {
  name: string;
  icon: ImageMetadata;
}

// AI, ML systems and infrastructure first, then web and data. Logos added as SVGs come from
// simple-icons (CC0), coloured with each brand's own hex.
export const technologies: Technology[] = [
  { name: "Python", icon: python },
  { name: "PyTorch", icon: pytorch },
  { name: "CUDA", icon: cuda },
  { name: "C++", icon: cplusplus },
  { name: "Kubernetes", icon: kubernetes },
  { name: "Docker", icon: docker },
  { name: "Linux", icon: linux },
  { name: "FastAPI", icon: fastapi },
  { name: "Redis", icon: redis },
  { name: "PostgreSQL", icon: postgresql },
  { name: "Django", icon: django },
  { name: "TypeScript", icon: typescript },
  { name: "React", icon: reactjs },
  { name: "Next.js", icon: nextjs },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "C#", icon: csharp },
  { name: "Git", icon: git },
  { name: "HTML 5", icon: html },
];
