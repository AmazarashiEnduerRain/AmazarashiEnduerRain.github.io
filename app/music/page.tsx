import type { Metadata } from "next";
import { artists } from "../collections";
import { Collection } from "../components/collection";

export const metadata: Metadata = {
  title: "Music",
  description: "A selection of songs from Liangxu Wei’s music collection.",
  alternates: { canonical: "/music/" },
  openGraph: {
    title: "Music — Liangxu Wei",
    description: "A selection of songs from Liangxu Wei’s music collection.",
    url: "/music/",
    images: ["/og.jpg"],
  },
};

export default function MusicPage() {
  return <Collection section="music" creators={artists} />;
}
