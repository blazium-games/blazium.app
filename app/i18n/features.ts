import { featuresList, type FeatureVideo } from "~/data/features";
import type { Locale } from "./locale";
import * as de from "./features.de";
import * as esEs from "./features.es-es";
import * as esMx from "./features.es-mx";
import * as fr from "./features.fr";
import * as ja from "./features.ja";
import * as ko from "./features.ko";
import * as pl from "./features.pl";
import * as ptBr from "./features.pt-br";
import * as ru from "./features.ru";
import * as tl from "./features.tl";
import * as uk from "./features.uk";
import * as vi from "./features.vi";
import * as zhCn from "./features.zh-cn";
import * as zhTw from "./features.zh-tw";

type FeatureCategory = keyof typeof featuresList;
type FeatureEntry = (typeof featuresList)[FeatureCategory][number];
type FeatureTitle = FeatureEntry["title"];
type LabelsOf<T> = T extends { readonly links: readonly { readonly label: infer L }[] }
  ? L extends string ? L : never
  : never;
type FeatureLinkLabel = LabelsOf<FeatureEntry>;

type Catalog = {
  featureCategories: Record<FeatureCategory, string>;
  features: Record<FeatureTitle, { readonly title: string; readonly description: string }>;
  featureLinkLabels: Record<FeatureLinkLabel, string>;
};

const catalogs: Record<Exclude<Locale, "en">, Catalog> = {
  ja,
  "zh-cn": zhCn,
  ko,
  ru,
  uk,
  "es-mx": esMx,
  "es-es": esEs,
  "pt-br": ptBr,
  de,
  fr,
  pl,
  "zh-tw": zhTw,
  vi,
  tl,
};

export type LocalizedFeatureGroup = {
  id: string;
  title: string;
  features: {
    id: string;
    img: string;
    videos?: readonly FeatureVideo[];
    title: string;
    description: string;
    links?: { url: string; label: string }[];
  }[];
};

function featureSlug(title: string): string {
  return title.toLowerCase().replaceAll(" ", "_");
}

export function localizeFeatures(locale: Locale): LocalizedFeatureGroup[] {
  const catalog = locale === "en" ? undefined : catalogs[locale];
  return Object.entries(featuresList).map(([category, features]) => {
    const categoryKey = category as FeatureCategory;
    return {
      id: category,
      title: catalog?.featureCategories[categoryKey] ?? category,
      features: features.map((feature) => {
        const titleKey = feature.title as FeatureTitle;
        const translated = catalog?.features[titleKey];
        const links = "links" in feature
          ? feature.links.map((link) => ({
            url: link.url,
            label: catalog?.featureLinkLabels[link.label] ?? link.label,
          }))
          : undefined;
        return {
          id: featureSlug(feature.title),
          img: feature.img,
          ...("videos" in feature ? { videos: feature.videos } : {}),
          title: translated?.title ?? feature.title,
          description: translated?.description ?? feature.description,
          ...(links ? { links } : {}),
        };
      }),
    };
  });
}
