import Link from "next/link";
import Nav from "./Nav";
import Footer from "./Footer";
import { Icon } from "./Icons";

export const T = {
  blue: "#3361FF",
  blueLight: "#93ACFF",
  blueBg: "rgba(51, 97, 255, 0.12)",
  blueBorder: "rgba(51, 97, 255, 0.28)",
  bg: "#0a0b0f",
  surface: "#0e1016",
  surface2: "#12151d",
  white: "#f4f5f7",
  dark: "#f4f5f7",
  text: "#f4f5f7",
  text2: "#a7aebb",
  text3: "#7b8391",
  border: "rgba(255, 255, 255, 0.07)",
  borderHover: "rgba(255, 255, 255, 0.14)",
  green: "#34d399",
};

export function EditorialFigure({ src, alt, caption }) {
  return (
    <figure className="editorial-figure">
      <div className="editorial-figure__frame">
        <img
          src={src}
          alt={alt}
          width={800}
          height={420}
          loading="lazy"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>
      {caption ? <figcaption className="editorial-figure__caption">{caption}</figcaption> : null}
    </figure>
  );
}

export function SubpageNav() {
  return <Nav />;
}

export function SubpageFooter() {
  return <Footer />;
}

export default function ArticleLayout({ children, relatedLinks }) {
  return (
    <div className="site subpage">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SubpageNav />

      <main id="main" className="subpage__main">
        <article className="article-body article-wrap">
          <div className="article-card">{children}</div>

          {relatedLinks?.length ? (
            <aside aria-label="Related RevPhlo pages" className="related-box">
              <p className="related-box__eyebrow">Related Pages &amp; Guides</p>
              <div className="related-box__grid">
                {relatedLinks.map((item) => (
                  <Link key={item.href} href={item.href} className="related-tile">
                    <span className="related-tile__tag">{item.tag}</span>
                    <span className="related-tile__label">{item.label}</span>
                  </Link>
                ))}
              </div>
            </aside>
          ) : null}

          <section className="subpage-cta" style={{ marginTop: 32 }}>
            <h2 className="subpage-cta__title">See RevPhlo with your own data</h2>
            <p className="subpage-cta__desc">
              Explore the interactive sandbox in 30 seconds or book a 20-minute diagnostic to map your post-booking pipeline live.
            </p>
            <div className="subpage-cta__actions">
              <Link href="/demo" className="btn btn--primary">
                Try Interactive Demo
                <Icon name="arrow-right" size={16} className="btn__arrow" />
              </Link>
              <Link href="/#book" className="btn btn--ghost">
                Book a 20-Min Diagnostic
              </Link>
            </div>
          </section>
        </article>
      </main>

      <SubpageFooter />
    </div>
  );
}
