import type { Route } from "./+types/error-test";
import style from "css/404.module.css";
import { MetaTags } from "comps/metatags";

/** Nothing links here. Staff use it to see that an error of this website arrives in the error list with a readable stack. */
export function loader({ request }: Route.LoaderArgs) {
  if (new URL(request.url).searchParams.get("on") === "server") failOnPurpose();
  return null;
}

function failOnPurpose(): never {
  throw new Error("This error was made on purpose on /error-test");
}

export default () => <>
  <MetaTags title="Error test" description="A page for staff to test the error reports of this website." keywords="" noindex />
  <main className={style["main"]}>
    <h1>Error test</h1>
    <p>
      This page is for staff. The first button makes an error in your browser. It is reported only if you allowed it on the data page
      and loaded this page afterwards, and it is sent when you leave the page. The second one makes the server fail and shows our error page.
    </p>
    <nav>
      <ul>
        <li><button type="button" onClick={failOnPurpose}>Make an error in the browser</button></li>
        <li><a className="button secondary" href="/error-test?on=server">Make an error on the server</a></li>
      </ul>
    </nav>
  </main>
</>;
