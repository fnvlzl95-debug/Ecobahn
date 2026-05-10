"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from "react";

type PlatformItem = {
  icon: string;
  title: string;
  desc: string;
};

type PlatformOrbitProps = {
  items: PlatformItem[];
};

const platformMeta = [
  { step: "FLOW 01", action: "캠페인 참여 데이터를 인증 흐름으로 보냅니다.", angle: -154, x: -1, y: -0.7 },
  { step: "FLOW 02", action: "개인 행동을 브랜드 성과와 연결합니다.", angle: -112, x: -0.95, y: -0.24 },
  { step: "FLOW 03", action: "활동 기록을 저탄소 인증 기준으로 정리합니다.", angle: -68, x: -0.9, y: 0.28 },
  { step: "FLOW 04", action: "캠페인 결과를 콘텐츠와 분석으로 확장합니다.", angle: -26, x: -0.82, y: 0.72 },
  { step: "FLOW 05", action: "성과 요약을 자동 리포트로 변환합니다.", angle: 26, x: 0.82, y: -0.72 },
  { step: "FLOW 06", action: "제품별 지속가능성 정보를 고객에게 보여줍니다.", angle: 68, x: 0.9, y: -0.28 },
  { step: "FLOW 07", action: "핵심 지표를 실시간 대시보드로 모니터링합니다.", angle: 112, x: 0.95, y: 0.24 },
  { step: "FLOW 08", action: "운영 규모에 맞춰 기능과 데이터를 조율합니다.", angle: 154, x: 1, y: 0.7 }
];

export default function PlatformOrbit({ items }: PlatformOrbitProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [manual, setManual] = useState(false);

  const enrichedItems = useMemo(
    () =>
      items.map((item, index) => ({
        ...item,
        ...platformMeta[index % platformMeta.length],
        index
      })),
    [items]
  );

  const activeItem = enrichedItems[activeIndex] ?? enrichedItems[0];

  useEffect(() => {
    if (manual || enrichedItems.length < 2) {
      return;
    }

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % enrichedItems.length);
    }, 2600);

    return () => window.clearInterval(interval);
  }, [enrichedItems.length, manual]);

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    const rect = section.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    section.style.setProperty("--mx", `${x.toFixed(2)}%`);
    section.style.setProperty("--my", `${y.toFixed(2)}%`);
  }

  function handlePointerLeave() {
    setManual(false);
    const section = sectionRef.current;
    if (!section) {
      return;
    }
    section.style.setProperty("--mx", "50%");
    section.style.setProperty("--my", "44%");
  }

  function activate(index: number) {
    setActiveIndex(index);
    setManual(true);
  }

  const coreStyle = {
    "--active-angle": `${activeItem?.angle ?? 0}deg`,
    "--active-x": `${activeItem?.x ?? 0}`,
    "--active-y": `${activeItem?.y ?? 0}`
  } as CSSProperties;

  return (
    <section
      ref={sectionRef}
      id="platform"
      className="platform-section screen-section is-interactive"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ "--mx": "50%", "--my": "44%" } as CSSProperties}
    >
      <header className="platform-heading">
        <span className="platform-ornament" aria-hidden="true">
          <i />
          <img src="/assets/index2/dashboard-icon-leaf.svg" alt="" />
          <i />
        </span>
        <h2>하나의 플랫폼, 유기적으로 연결되는 기능</h2>
        <p>모든 기능이 유기적으로 연결되어 더 큰 임팩트를 만듭니다.</p>
      </header>

      <div className="platform-grid" style={coreStyle}>
        <div className="platform-cluster platform-cluster-left">
          {enrichedItems.slice(0, 4).map((item, index) => (
            <PlatformButton
              key={item.title}
              item={item}
              active={item.index === activeIndex}
              localIndex={index}
              onActivate={() => activate(item.index)}
            />
          ))}
        </div>

        <div className="platform-core" aria-label="Ecobahn platform core">
          <span className="platform-core-aura" aria-hidden="true" />
          <span className="platform-ring-dot dot-a" aria-hidden="true" />
          <span className="platform-ring-dot dot-b" aria-hidden="true" />
          <span className="platform-ring-dot dot-c" aria-hidden="true" />
          <span className="platform-ring-dot dot-d" aria-hidden="true" />
          <div className="platform-core-card">
            <span className="brand-mark">
              <img src="/assets/index2/ecobahn-logo-mark.png" alt="" />
            </span>
            <strong>Ecobahn</strong>
            <small>PLATFORM</small>
          </div>
          <div className="platform-live-panel" aria-hidden="true">
            <span>{activeItem?.step}</span>
            <strong>{activeItem?.title}</strong>
            <p>{activeItem?.action}</p>
          </div>
        </div>

        <div className="platform-cluster platform-cluster-right">
          {enrichedItems.slice(4).map((item, index) => (
            <PlatformButton
              key={item.title}
              item={item}
              active={item.index === activeIndex}
              localIndex={index}
              onActivate={() => activate(item.index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function PlatformButton({
  item,
  active,
  localIndex,
  onActivate
}: {
  item: PlatformItem & { index: number };
  active: boolean;
  localIndex: number;
  onActivate: () => void;
}) {
  return (
    <button
      type="button"
      className={`platform-pill${active ? " is-active" : ""}`}
      aria-pressed={active}
      onFocus={onActivate}
      onPointerEnter={onActivate}
      style={{ "--stagger": localIndex } as CSSProperties}
    >
      <span className="platform-icon">
        <img src={item.icon} alt="" />
      </span>
      <span className="platform-divider" aria-hidden="true" />
      <span>
        <strong>{item.title}</strong>
        <small>{item.desc}</small>
      </span>
      <span className="platform-node" aria-hidden="true" />
      <span className="platform-signal" aria-hidden="true" />
    </button>
  );
}
