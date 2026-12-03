import { TRAFFIC_CAR_URL, TRAFFIC_COIN_URL, TRAFFIC_REALESTATE_URL } from "@/lib/site";

const OTHER_TOPICS = [
  { href: TRAFFIC_REALESTATE_URL, label: "부동산" },
  { href: TRAFFIC_COIN_URL, label: "코인" },
];

/** Compact sister-site line for 나두 유튜브 신호등. Own site, not a paid placement. */
export function YoutubeTrafficPromo() {
  return (
    <aside className="mt-5 rounded-2xl border border-line bg-card px-4 py-3" aria-label="나두 유튜브 신호등">
      <p className="text-xs leading-relaxed text-muted">
        유튜브, 보기 전에 신호등부터 — AI가 볼만한 영상만 골라줘요
      </p>
      <a
        href={TRAFFIC_CAR_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1.5 inline-block text-sm font-medium text-ink hover:text-accent"
      >
        🚦 자동차 유튜브 신호등
      </a>
      <nav className="mt-2 flex flex-wrap gap-1.5" aria-label="다른 주제 신호등">
        {OTHER_TOPICS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-line px-2 py-0.5 text-[11px] leading-5 text-muted hover:border-accent hover:text-accent"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
