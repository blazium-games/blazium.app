import type { Route } from "./+types/layout";
import style from "css/layout.module.css";
import { Outlet, Link, NavLink, useLocation, useNavigate } from "react-router";
import { LINKS } from "~/data/links";
import { IoMenu, IoClose } from "react-icons/io5";
import { publicAsset } from "~/lib/publicAsset";
import { LOCALE_META, LOCALES, localeCookie, localizePath, type Locale } from "~/i18n/locale";
import { useI18n } from "~/i18n/use-i18n";
import { connectors } from "~/i18n/connectors";
import { cookies } from "~/i18n/cookies";
import { gameHealth } from "~/i18n/gameHealth";

const logoSrc = publicAsset("/images/Brand Kit/Logo/SVG/Blazium_Logo.svg");

function LanguageSwitch() {
  const { locale, m } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();
  const here = `${location.pathname}${location.search}${location.hash}`;

  return (
    <select
      className={style["langSwitch"]}
      aria-label={m.nav.language}
      value={locale}
      onChange={(event) => {
        const next = event.target.value as Locale;
        document.cookie = localeCookie(next);
        navigate(localizePath(here, next));
      }}
    >
      {LOCALES.map((code) => (
        <option key={code} value={code} lang={LOCALE_META[code].htmlLang}>
          {LOCALE_META[code].label}
        </option>
      ))}
    </select>
  );
}

export const Header = () => {
  const { pathname } = useLocation();
  const { m, p, lp } = useI18n();
  return (
    <header className={style["header"]}>
      <nav>
        <Link to={lp("/")}>
          <img src={logoSrc} alt={m.nav.logoAlt} height={24} width={24} />
          <span>Blazium</span>
        </Link>
        <div>
          <NavLink to={lp("/download")} end>{m.nav.download}</NavLink>
          <NavLink to={lp("/download/hub")}>Hub</NavLink>
          <NavLink to={lp("/features")}>{m.nav.features}</NavLink>
          <NavLink to={lp("/migrate")}>{p.migrate.nav}</NavLink>
          <NavLink to={lp("/platform")}>{p.platform.nav}</NavLink>
          <NavLink to={lp("/news")}>{m.nav.news}</NavLink>
        </div>
      </nav>
      <div className={style["headerTools"]}>
        <nav>
          <Link to={LINKS.documentation}>{m.nav.documentation}</Link>
        </nav>
        <LanguageSwitch />
        <button type="button" className="secondary" aria-label={m.nav.menu} aria-haspopup="dialog" popoverTarget="mobile-menu" popoverTargetAction="show">
          <IoMenu />
        </button>
      </div>
      <dialog id="mobile-menu" aria-label={m.nav.menu} popover="auto" key={pathname}>
        <button type="button" className="secondary" aria-label={m.nav.closeMenu} popoverTarget="mobile-menu" popoverTargetAction="hide">
          <IoClose />
        </button>
        <nav>
          <Link to={lp("/")}>
            <img src={logoSrc} alt={m.nav.logoAlt} height={24} width={24} />
            <span>Blazium</span>
          </Link>
          <hr />
          <NavLink to={lp("/download")} end>{m.nav.download}</NavLink>
          <NavLink to={lp("/download/hub")}>Hub</NavLink>
          <NavLink to={lp("/features")}>{m.nav.features}</NavLink>
          <NavLink to={lp("/migrate")}>{p.migrate.nav}</NavLink>
          <NavLink to={lp("/platform")}>{p.platform.nav}</NavLink>
          <NavLink to={lp("/news")}>{m.nav.news}</NavLink>
        </nav>
        <hr />
        <nav>
          <span>{m.nav.learnMore}</span>
          <Link to={LINKS.documentation}>{m.nav.documentation}</Link>
          <Link to={LINKS.discord}>Discord</Link>
          <Link to={LINKS.twitter}>X/Twitter</Link>
          <Link to={LINKS.github}>GitHub</Link>
          <Link to={lp("/developers")}>{m.nav.developers}</Link>
          <Link to={lp("/changelog")}>{m.nav.changelog}</Link>
          <LanguageSwitch />
        </nav>
      </dialog>
    </header>
  )
}

export const Footer = () => {
  const { m, p, lp, locale } = useI18n();
  return (
    <footer className={style["footer"]}>
      <nav>
        <div>
          <h2>{m.nav.getStarted}</h2>
          <Link to={lp("/download")}>{m.nav.download}</Link>
          <Link to={lp("/download/hub")}>Blazium Hub</Link>
          <Link to={lp("/features")}>{m.nav.features}</Link>
          <Link to={lp("/platform")}>Blazium Games</Link>
          <Link to={lp("/game-health")}>{gameHealth[locale].nav}</Link>
          <Link to={LINKS.documentation}>{m.nav.documentation}</Link>
          <Link to={lp("/changelog")}>{m.nav.changelog}</Link>
        </div>
        <div>
          <h2>{m.nav.resources}</h2>
          <Link to={lp("/news")}>{m.nav.news}</Link>
          <Link to={lp("/ai-agents")}>{p.aiAgents.nav}</Link>
          <Link to={lp("/connectors")}>{connectors[locale].nav}</Link>
          <Link to={lp("/migrate")}>{p.migrate.nav}</Link>
          <Link to={lp("/sponsors")}>{m.nav.sponsors}</Link>
          <Link to={lp("/developers")}>{m.nav.developers}</Link>
          <Link to={lp("/brand-kit")}>{m.nav.brandKit}</Link>
          <Link to={lp("/data")}>{p.dataConsent.title}</Link>
          <Link to={`${lp("/data")}#cookies`}>{cookies[locale].nav}</Link>
        </div>
        <div>
          <h2>{m.nav.followUs}</h2>
          <Link to={LINKS.discord}>Discord</Link>
          <Link to={LINKS.github}>GitHub</Link>
          <Link to={LINKS.indiedb}>IndieDB</Link>
          <Link to={LINKS.twitter}>X/Twitter</Link>
          <Link to={LINKS.youtube}>YouTube</Link>
          <Link to={LINKS.itchio}>itch.io</Link>
        </div>
      </nav>
      <small>
        {import.meta.env.DEV ? "DEV" : import.meta.env["VITE_GITHUB_PAGES"] ? "GH_PAGES" : "PROD"}
        {" | "}
        <Link to={`${LINKS.website_repo}/blob/master/LICENSE`}>
          {m.footer.license(new Date().getFullYear())}
        </Link>
      </small>
    </footer>
  )
}

export default ({ }: Route.ComponentProps) => {
  return <>
    <Header />
    <Outlet />
    <Footer />
  </>
}
