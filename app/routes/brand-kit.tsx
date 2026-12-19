import type { Route } from "./+types/brand-kit";
import style from "css/brand-kit.module.css";
import { MetaTags } from "comps/metatags";
import { publicAsset } from "~/lib/publicAsset";
import { useI18n } from "~/i18n/use-i18n";

const PATH = publicAsset("/images/Brand Kit");

export async function markdown() {
  const content = 
`> For an index of all blazium.app content, see [/llms.txt](/llms.txt).

# Blazium Engine brand kit

## Logo

![](${PATH}/Logo/SVG/Blazium_Logo.svg)
![](${PATH}/Logo/SVG/Blazium_Logo_White_Outline.svg)
![](${PATH}/Logo/SVG/Blazium_Logo_Black_Outline.svg)

## Horizontal

![](${PATH}/Logo & Wordmark (horizontal)/SVG/Blazium_Logo_Light_Text.svg)
![](${PATH}/Logo & Wordmark (horizontal)/SVG/Blazium_Logo_Dark_Text.svg)
![](${PATH}/Logo & Wordmark (horizontal)/SVG/Blazium_Logo_White_Outline.svg)
![](${PATH}/Logo & Wordmark (horizontal)/SVG/Blazium_Logo_Black_Outline.svg)

## Vertical

![](${PATH}/Logo & Wordmark (vertical)/SVG/Blazium_Logo_Light_Text.svg)
![](${PATH}/Logo & Wordmark (vertical)/SVG/Blazium_Logo_Dark_Text.svg)
![](${PATH}/Logo & Wordmark (vertical)/SVG/Blazium_Logo_White_Outline.svg)
![](${PATH}/Logo & Wordmark (vertical)/SVG/Blazium_Logo_Black_Outline.svg)
`;
  return content;
}

export default ({ }: Route.ComponentProps) => {
  const { m, p } = useI18n();
  const v = p.seo.variants;
  const alt = (file: string) => p.seo.logoAlt(
    file.includes("White_Outline") ? v.whiteOutline
      : file.includes("Black_Outline") ? v.blackOutline
      : file.includes("Light_Text") ? v.lightText
      : file.includes("Dark_Text") ? v.darkText
      : v.color);
  return <>
    <MetaTags
      title={p.seo.brandTitle}
      description={p.seo.brandDescription}
      image="/images/Brand Kit/Logo/PNG/Blazium_Logo.png"
      imageAlt={p.seo.logoAlt(v.color)}
      imageWidth={1024}
      imageHeight={1024}
      cardType="summary"
      breadcrumbs={[{ name: m.nav.brandKit, path: "/brand-kit" }]}
    />
    <main className={style["main"]}>
      <h1>{m.brand.title}</h1>
      <section>
        <h2>{m.brand.logo}</h2>
        <div>
          <img src={`${PATH}/Logo/SVG/Blazium_Logo.svg`} alt={alt("/Logo/SVG/Blazium_Logo.svg")} className={style["light_bg"]} />
          <img src={`${PATH}/Logo/SVG/Blazium_Logo_White_Outline.svg`} alt={alt("/Logo/SVG/Blazium_Logo_White_Outline.svg")} className={style["dark_bg"]} />
          <img src={`${PATH}/Logo/SVG/Blazium_Logo_Black_Outline.svg`} alt={alt("/Logo/SVG/Blazium_Logo_Black_Outline.svg")} className={style["light_bg"]} />
        </div>
      </section>
      <section>
        <h2>{m.brand.horizontal}</h2>
        <div>
          <img src={`${PATH}/Logo & Wordmark (horizontal)/SVG/Blazium_Logo_Light_Text.svg`} alt={alt("/Logo & Wordmark (horizontal)/SVG/Blazium_Logo_Light_Text.svg")} className={style["dark_bg"]} />
          <img src={`${PATH}/Logo & Wordmark (horizontal)/SVG/Blazium_Logo_Dark_Text.svg`} alt={alt("/Logo & Wordmark (horizontal)/SVG/Blazium_Logo_Dark_Text.svg")} className={style["light_bg"]} />
          <img src={`${PATH}/Logo & Wordmark (horizontal)/SVG/Blazium_Logo_White_Outline.svg`} alt={alt("/Logo & Wordmark (horizontal)/SVG/Blazium_Logo_White_Outline.svg")} className={style["dark_bg"]} />
          <img src={`${PATH}/Logo & Wordmark (horizontal)/SVG/Blazium_Logo_Black_Outline.svg`} alt={alt("/Logo & Wordmark (horizontal)/SVG/Blazium_Logo_Black_Outline.svg")} className={style["light_bg"]} />
        </div>
      </section>
      <section>
        <h2>{m.brand.vertical}</h2>
        <div>
          <img src={`${PATH}/Logo & Wordmark (vertical)/SVG/Blazium_Logo_Light_Text.svg`} alt={alt("/Logo & Wordmark (vertical)/SVG/Blazium_Logo_Light_Text.svg")} className={style["dark_bg"]} />
          <img src={`${PATH}/Logo & Wordmark (vertical)/SVG/Blazium_Logo_Dark_Text.svg`} alt={alt("/Logo & Wordmark (vertical)/SVG/Blazium_Logo_Dark_Text.svg")} className={style["light_bg"]} />
          <img src={`${PATH}/Logo & Wordmark (vertical)/SVG/Blazium_Logo_White_Outline.svg`} alt={alt("/Logo & Wordmark (vertical)/SVG/Blazium_Logo_White_Outline.svg")} className={style["dark_bg"]} />
          <img src={`${PATH}/Logo & Wordmark (vertical)/SVG/Blazium_Logo_Black_Outline.svg`} alt={alt("/Logo & Wordmark (vertical)/SVG/Blazium_Logo_Black_Outline.svg")} className={style["light_bg"]} />
        </div>
      </section>
    </main>
  </>
}