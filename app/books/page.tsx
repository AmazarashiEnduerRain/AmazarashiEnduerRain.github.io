import type { Metadata } from "next";
import { authors } from "../collections";
import { Collection } from "../components/collection";

export const metadata: Metadata = {
  title: "Books",
  description: "Books and personal recommendations from Liangxu Wei.",
  alternates: { canonical: "/books/" },
  openGraph: {
    title: "Books — Liangxu Wei",
    description: "Books and personal recommendations from Liangxu Wei.",
    url: "/books/",
    images: ["/og.jpg"],
  },
};

export default function BooksPage() {
  return <Collection section="books" creators={authors} />;
}
