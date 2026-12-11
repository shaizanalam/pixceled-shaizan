import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PROFILE.name} — Full-Stack Developer, AI Builder & IoT Tinkerer`,
    short_name: PROFILE.name,
    description: PROFILE.heroIntro,
    start_url: "/",
    display: "standalone",
    background_color: "#2a2142",
    theme_color: "#8ed2f2",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
