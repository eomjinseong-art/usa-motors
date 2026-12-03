import type { Metadata } from "next";

export const SITE_URL = "https://usa-motors.vercel.app";
export const SITE_NAME = "USA Motors";
export const SITE_NAME_KO = "미국차 컬렉션 아카이브";
export const SITE_DESCRIPTION =
  "클래식부터 현재까지, 미국 자동차 브랜드와 모델 네임플레이트를 한자리에 모은 한국어 카탈로그 아카이브.";

/** Abacus visitor counter. One hit per browser per local day. */
export const ABACUS_NAMESPACE = "usa-motors";
export const ABACUS_KEY = "visits";
export const ABACUS_STORAGE_KEY = "usa-abacus-day";

export const PARTS_ORIGIN = "https://car-parts-cpang.vercel.app";

export const BRITISH_MOTORS_URL = "https://british-motors.vercel.app";
export const LONGRENT_GUIDE_URL = "https://longrent-guide.vercel.app/?utm_source=usa-motors&utm_medium=footer&utm_campaign=car-network";
export const NADOO_GARAGE_URL = "https://nadoo-garage.vercel.app";
export const BOND_ARCHIVE_URL = "https://bond-archive-two.vercel.app";
export const FF_ARCHIVE_URL = "https://ff-archive.vercel.app";
export const MI_ARCHIVE_URL = "https://mi-archive.vercel.app";
export const JOHNWICK_ARCHIVE_URL = "https://johnwick-archive.vercel.app";

/** 나두 유튜브 신호등 — AI summaries rated green / yellow / red. */
export const TRAFFIC_CAR_URL = "https://nadoo-traffic-car.vercel.app";
export const TRAFFIC_REALESTATE_URL = "https://nadoo-traffic-realestate.vercel.app";
export const TRAFFIC_COIN_URL = "https://nadoo-traffic-coin.vercel.app";

export function partsHref(campaign: string) {
  const url = new URL(PARTS_ORIGIN);
  url.searchParams.set("utm_source", "usa-motors");
  url.searchParams.set("utm_medium", "cta");
  url.searchParams.set("utm_campaign", campaign);
  return url.toString();
}

export function absoluteUrl(path: string) {
  if (path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "ko_KR",
      type: "website",
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}
