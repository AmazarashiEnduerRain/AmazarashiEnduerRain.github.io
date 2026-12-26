import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";

const email = "241880152@smail.nju.edu.cn";

export default function Home() {
  return (
    <>
      <SiteHeader currentPage="home" />
      <main>
        <section className="profile" id="about">
          <h1>Liangxu Wei</h1>
          <p className="affiliation">
            Undergraduate at <a href="https://www.nju.edu.cn/en/">Nanjing University</a>, Suzhou&nbsp;Campus
          </p>
          <p id="research">
            My research interests are <strong>Neuro-Symbolic AI</strong> and <strong>AI Agents</strong>.
          </p>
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
      </main>
      <SiteFooter campus />
    </>
  );
}
