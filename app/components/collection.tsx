import { workId, type Creator, type Work } from "../collections";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";
import { WorkAnchor } from "./work-anchor";

function titleLanguage(work: Work, creator: Creator, books: boolean) {
  if (/^[\x00-\x7F]+$/.test(work.title)) return "en";
  return books || work.originalTitle ? "zh-Hans" : creator.workLang;
}

function catalogLink(books: boolean, creator: string, title: string) {
  const query = encodeURIComponent(`${title} ${creator}`);
  return books
    ? `https://search.worldcat.org/search?q=${query}`
    : `https://musicbrainz.org/search?query=${query}&type=recording&method=indexed`;
}

export function Collection({ section, creators }: {
  section: "books" | "music";
  creators: Creator[];
}) {
  const books = section === "books";
  const item = books ? "book" : "track";
  return (
    <>
      <SiteHeader currentPage={section} />
      <main className="collection">
        <div className="collection-title">
          <h1>{books ? "Books" : "Music"}</h1>
          {books && <span className="legend"><span aria-hidden="true">★</span> Top picks</span>}
        </div>
        {creators.map((creator) => (
          <details key={creator.name} className="creator">
            <summary>
              <span className="name">
                {creator.name}
                {creator.alias && <span lang={books ? "zh-Hans" : undefined}>{creator.alias}</span>}
              </span>
              <span className="count">
                {creator.works.length} {item}{creator.works.length === 1 ? "" : "s"}
              </span>
              <span className="toggle" aria-hidden="true" />
            </summary>
            <div className="works">
              {creator.works.map((work) => (
                <details className="work" key={work.title} id={workId(creator, work)}>
                  <summary>
                    <span lang={titleLanguage(work, creator, books)}>
                      {work.title}
                    </span>
                    {work.recommended && (
                      <span className="star" role="img" aria-label="Absolute recommendation">★</span>
                    )}
                    <span className="toggle" aria-hidden="true" />
                  </summary>
                  <div className="detail">
                    {work.originalTitle && (
                      <span lang={work.originalTitle.lang}>{work.originalTitle.text}</span>
                    )}
                    {work.note && <p>{work.note}</p>}
                    {work.recommended && <span lang="zh-Hans">绝对推荐</span>}
                    <a href={catalogLink(books, creator.name, work.originalTitle?.text ?? work.title)}>
                      {books ? "Find in WorldCat" : "Find on MusicBrainz"}
                    </a>
                  </div>
                </details>
              ))}
            </div>
          </details>
        ))}
        <WorkAnchor />
      </main>
      <SiteFooter />
    </>
  );
}
