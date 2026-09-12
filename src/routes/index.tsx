import { createFileRoute } from "@tanstack/react-router";

import earthTexture from "@/assets/earth-night.jpg.asset.json";
import pageAsset from "@/assets/promethean-minds-bg.jpg.asset.json";
import staticOverlayAsset from "@/assets/promethean-minds-overlay.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Promethean Minds | Research & Innovation Club" },
      {
        name: "description",
        content:
          "Promethean Minds Research & Innovation Club explores ideas, research, and people building a brighter tomorrow.",
      },
      { property: "og:title", content: "Promethean Minds | Research & Innovation Club" },
      {
        property: "og:description",
        content:
          "Ideas, research, and people working together toward a brighter tomorrow.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="showcase" aria-label="Promethean Minds Research and Innovation Club">
      <div className="showcase__stage">
        <img
          className="showcase__artwork"
          src={pageAsset.url}
          fetchPriority="high"
          loading="eager"
          decoding="async"
          alt="Promethean Minds Research and Innovation Club, exploring artificial intelligence, cyber security, data science, robotics, space, biotech, interdisciplinary research, and sustainability."
        />

        <div className="showcase__earth" aria-hidden="true">
          <div className="showcase__earth-track">
            <img src={earthTexture.url} alt="" width={2048} height={1024} />
            <img src={earthTexture.url} alt="" width={2048} height={1024} />
          </div>
        </div>

        <img
          className="showcase__overlay"
          src={staticOverlayAsset.url}
          alt=""
          aria-hidden="true"
        />
      </div>
    </main>
  );
}