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
          <section id="research" aria-label="Research interests">
            <p>
              <strong>Neuro-Symbolic AI.</strong> I’m currently exploring abductive
              learning (ABL) and formal frameworks for AI agents.
            </p>
            <p>
              <strong>AI Agents.</strong> I’m interested in how self-evolving agents
              improve through experience.
            </p>
          </section>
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
