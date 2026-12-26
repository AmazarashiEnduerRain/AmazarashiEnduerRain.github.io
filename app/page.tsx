import { authors, artists, titleLanguage, workId, type Creator } from "./collections";
import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";

const email = "241880152@smail.nju.edu.cn";

function Selection({ section, creators, titles }: {
  section: "books" | "music";
  creators: Creator[];
  titles: string[];
}) {
  return (
    <section>
      <h2>
        <a href={`/${section}/`}>
          <img src={section === "books" ? "/book.svg" : "/headphones.svg"} width="22" height="22" alt="" />
          {section === "books" ? "Books" : "Music"}
        </a>
      </h2>
      <ul>
        {titles.map((title) => {
          const creator = creators.find((entry) =>
            entry.works.some((work) => work.title === title)
          );
          if (!creator) return null;
          return (
            <li key={title}>
              <a href={`/${section}/#${encodeURIComponent(workId(creator, { title }))}`}>
                <span lang={titleLanguage(title, section)}>{title}</span>
                <span className="byline">{creator.name}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader currentPage="home" />
      <main>
        <section className="profile" id="about">
          <h1>Liangxu Wei</h1>
          <p>Student at <a href="https://www.nju.edu.cn/en/">Nanjing University</a></p>
          <address id="contact">
            <a href={`mailto:${email}`}>
              <img src="/envelope.svg" width="17" height="17" alt="" />
              {email}
            </a>
            <a href="https://github.com/AmazarashiEnduerRain">
              <img src="/github.svg" width="17" height="17" alt="" />
              GitHub
            </a>
          </address>
          <img className="avatar" src="/avatar.jpg" alt="" width="460" height="460" />
        </section>
        <div className="selections">
          <Selection section="books" creators={authors}
            titles={["地球上最后的夜晚", "百年孤独", "都柏林人"]} />
          <Selection section="music" creators={artists}
            titles={["光、再考", "青空", "假行僧"]} />
        </div>
      </main>
      <SiteFooter campus />
    </>
  );
}
