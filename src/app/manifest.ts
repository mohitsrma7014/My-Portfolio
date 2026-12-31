import type { MetadataRoute } from "next";
import { PROFILE } from "@/lib/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PROFILE.name} — ${PROFILE.role}`,
    short_name: "Mohit Sharma",
    description: PROFILE.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#f6faf8",
    theme_color: "#f6faf8",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
