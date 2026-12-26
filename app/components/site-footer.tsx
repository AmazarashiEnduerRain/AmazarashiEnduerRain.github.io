export function SiteFooter({ campus = false }: { campus?: boolean }) {
  return (
    <footer>
      {campus && <img className="campus" src="/campus.webp" alt="" width="2172" height="724" />}
      <small>© {new Date().getFullYear()} Liangxu Wei</small>
    </footer>
  );
}
