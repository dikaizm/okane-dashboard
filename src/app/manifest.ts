import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Okane Factory — Lead Intelligence",
    short_name: "Okane",
    description: "Evidence-backed B2B opportunity discovery",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#09090b",
    theme_color: "#1d4ed8",
    categories: ["business", "productivity"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Prospects", url: "/prospects", icons: [{ src: "/icon-192.png", sizes: "192x192" }] },
      { name: "Opportunities", url: "/opportunities?review_status=pending", icons: [{ src: "/icon-192.png", sizes: "192x192" }] },
      { name: "Outreach drafts", url: "/outreach?status=draft", icons: [{ src: "/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
