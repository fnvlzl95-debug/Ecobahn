import {
  ArrowRight,
  Buildings,
  ChartBar,
  ChartLineUp,
  ClipboardText,
  Leaf,
  Medal,
  UserCircle,
  UsersThree
} from "@phosphor-icons/react/dist/ssr";
import type { CSSProperties, ReactNode } from "react";
import HeroPlanet from "./components/HeroPlanet";
import PlatformOrbit from "./components/PlatformOrbit";

const metrics = [
  { icon: Leaf, value: "3,230t", label: "탄소 절감량", sub: "CO₂e" },
  { icon: UsersThree, value: "501+", label: "함께한 브랜드" },
  { icon: ChartBar, value: "128", label: "완료 프로젝트" },
  { icon: Medal, value: "86", label: "평균 ESG Score" }
];

const heroFeatures = [
  {
    icon: Leaf,
    title: "실행 중심 캠페인",
    short: "실행 캠페인",
    desc: "브랜드의 이야기를 실제 행동으로 연결"
  },
  {
    icon: ClipboardText,
    title: "데이터 기반 인증",
    short: "데이터 인증",
    desc: "국제 기준에 맞춘 데이터 관리로 신뢰 확보"
  },
  {
    icon: ChartLineUp,
    title: "리포트 자동화 & AI 인사이트",
    short: "AI 리포트",
    desc: "성과 데이터를 분석하고 리포트와 인사이트를 자동 생성"
  }
];

const partners = [
  { name: "Greenify", className: "partner-leaf" },
  { name: "NATURELab", className: "partner-leaf" },
  { name: "Re:Earth", className: "partner-earth" },
  { name: "SOLVAY", className: "solvay" },
  { name: "PUREPLANET", className: "partner-cycle" },
  { name: "CLIMA", className: "partner-cube" },
  { name: "terra", className: "partner-globe" }
];

const proofItems = [
  {
    icon: "/assets/index2/dashboard-icon-leaf.svg",
    title: "실행 중심 캠페인",
    desc: "브랜드의 이야기를 실제 행동으로 연결하고 참여를 설계합니다.",
    image: "/assets/newsletter-nature@2x.png",
    imageClass: "seed"
  },
  {
    icon: "/assets/index2/dashboard-icon-clipboard.svg",
    title: "데이터 기반 인증",
    desc: "국제 기준에 맞춘 데이터 관리로 저탄소 인증을 지원합니다.",
    image: "/assets/index2/hero-eco-city.png",
    imageClass: "wind"
  },
  {
    icon: "/assets/index2/icon-dashboard.svg",
    title: "리포트 자동화 & AI 인사이트",
    desc: "성과 데이터를 분석하고 리포트와 인사이트를 자동으로 생성합니다.",
    imageClass: "data"
  }
];

const platformItems = [
  { icon: "/assets/index2/icon-campaign.svg", title: "ESG 캠페인", desc: "참여형 캠페인 제작과 운영" },
  { icon: "/assets/index2/icon-climate.svg", title: "기후행동", desc: "개인과 브랜드 활동 연결" },
  { icon: "/assets/index2/icon-cert.svg", title: "저탄소 인증센터", desc: "국제 기준 기반 인증 관리" },
  { icon: "/assets/index2/icon-ai.svg", title: "AI 스튜디오", desc: "콘텐츠 자동 생성과 분석" },
  { icon: "/assets/index2/icon-report.svg", title: "임팩트 리포트", desc: "자동화된 성과 요약" },
  { icon: "/assets/index2/icon-label.svg", title: "에코 라벨", desc: "제품별 지속가능성 표기" },
  { icon: "/assets/index2/icon-dashboard.svg", title: "데이터 대시보드", desc: "성과 추적과 모니터링" },
  { icon: "/assets/index2/icon-plan.svg", title: "구독 플랜", desc: "운영 규모별 맞춤 플랜" }
];

const impactKpis = [
  { icon: Leaf, value: "12,458", unit: "tCO₂e", label: "누적 탄소저감량" },
  { icon: Buildings, value: "1,248", unit: "개", label: "참여 브랜드" },
  { icon: UsersThree, value: "256K", unit: "명", label: "누적 참여자" },
  { icon: ClipboardText, value: "367", unit: "건", label: "발행 리포트" }
];

const journeySteps = [
  { icon: "/assets/index2/icon-diagnose.svg", title: "진단", desc: "현재 현황을 분석하고 목표를 정의합니다." },
  { icon: "/assets/index2/icon-design.svg", title: "설계", desc: "성과 중심의 전략과 캠페인을 설계합니다." },
  { icon: "/assets/index2/icon-launch.svg", title: "실행", desc: "캠페인과 활동을 실제 실행합니다." },
  { icon: "/assets/index2/icon-measure.svg", title: "측정", desc: "데이터로 성과를 추적하고 개선합니다." },
  { icon: "/assets/index2/icon-trust.svg", title: "인증", desc: "국제 기준 기반 인증으로 신뢰를 확보합니다." },
  { icon: "/assets/index2/icon-share.svg", title: "확산", desc: "성과를 공유하고 더 큰 변화를 만듭니다." }
];

const mapDensity = [
  { region: "북미", level: "높음", width: "82%", color: "#00604d" },
  { region: "유럽", level: "보통", width: "72%", color: "#43a871" },
  { region: "아시아", level: "높음", width: "88%", color: "#00604d" },
  { region: "오세아니아", level: "낮음", width: "44%", color: "#a8cf8b" }
];

const resources = [
  {
    image: "/assets/index2/hero-eco-city.png",
    title: "2026 글로벌 ESG 규제 동향",
    desc: "주요 국가별 ESG 규제 변화를 한눈에 정리했습니다."
  },
  {
    image: "/assets/hero-landscape@2x.png",
    title: "탄소중립 달성을 위한 5가지 전략",
    desc: "브랜드가 지금 실행할 수 있는 전략을 소개합니다."
  },
  {
    image: "/assets/newsletter-nature@2x.png",
    title: "브랜드 인터뷰: 에코반 사용사례",
    desc: "데이터 기반 캠페인 운영 경험을 들어봅니다."
  }
];

function SectionHeading({
  eyebrow,
  title,
  desc
}: {
  eyebrow?: string;
  title: ReactNode;
  desc: string;
}) {
  return (
    <header className="section-heading">
      {eyebrow ? <span>{eyebrow}</span> : null}
      <h2>{title}</h2>
      <p>{desc}</p>
    </header>
  );
}

export default function Home() {
  return (
    <main className="site-shell">
      <header className="top-nav">
        <a className="brand" href="#" aria-label="Ecobahn home">
          <span className="brand-mark">
            <img src="/assets/index2/ecobahn-logo-mark.png" alt="" />
          </span>
          <span>Ecobahn</span>
        </a>
        <nav className="nav-links" aria-label="주요 메뉴">
          <a href="#platform">탐험하기</a>
          <a href="#proof">브랜드</a>
          <a href="#stories">캠페인</a>
          <a href="#impact">저탄소 인증센터</a>
          <a href="#resources">AI 스튜디오</a>
          <a href="#journey">아카데미</a>
          <a href="#resources">뉴스</a>
          <a href="#footer">About</a>
        </nav>
        <a className="account-link" href="#" aria-label="마이페이지">
          <UserCircle size={30} weight="regular" />
        </a>
      </header>

      <section className="hero-section screen-section">
        <div className="hero-title">
          <h1>
            지속가능한 성장은
            <br />
            <em>실행</em>에서 시작됩니다
          </h1>
          <p>데이터 · 기술 · 사람을 연결해 브랜드의 임팩트를 실현합니다</p>
        </div>

        <div className="hero-stage">
          <aside className="metric-rail" aria-label="핵심 지표">
            {metrics.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.value}>
                  <span className="rail-icon">
                    <Icon size={22} weight="duotone" />
                  </span>
                  <strong>{item.value}</strong>
                  <span>
                    {item.label}
                    {item.sub ? <small>{item.sub}</small> : null}
                  </span>
                </article>
              );
            })}
          </aside>

          <div className="planet-frame" aria-label="3D 에코반 플랫폼">
            <span className="data-stream data-stream-left" />
            <span className="data-stream data-stream-right" />
            <span className="float-cube cube-a" />
            <span className="float-cube cube-b" />
            <span className="float-cube cube-c" />
            <HeroPlanet />
          </div>

          <aside className="feature-rail" aria-label="핵심 기능">
            {heroFeatures.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title}>
                  <span className="feature-node">
                    <Icon size={30} weight="duotone" />
                  </span>
                  <span>
                    <strong>
                      <span className="feature-title-full">{item.title}</span>
                      <span className="feature-title-short">{item.short}</span>
                    </strong>
                    <small>{item.desc}</small>
                  </span>
                </article>
              );
            })}
          </aside>
        </div>

      </section>

      <section id="proof" className="proof-section screen-section">
        <div className="proof-copy">
          <p className="eyebrow">
            <Leaf size={20} weight="duotone" />
            Ecobahn Platform
          </p>
          <h2>
            <span>Why leading brands</span>
            <span>choose Ecobahn</span>
          </h2>
          <blockquote>
            “지속가능한 성장은
            <br />
            실행에서 시작됩니다.”
          </blockquote>
          <p>
            에코반은 데이터와 기술, 사람을 연결해 브랜드의 지속가능한 성장을 함께
            설계합니다. 실행할 수 있는 캠페인, 더 큰 임팩트를 만드세요.
          </p>
          <a className="text-link" href="#platform">
            에코반 소개 보기 <ArrowRight size={18} weight="bold" />
          </a>
        </div>
        <div className="proof-list">
          {proofItems.map((item) => (
            <article key={item.title}>
              <span className="proof-icon">
                <img src={item.icon} alt="" />
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
              <span className={`proof-thumb ${item.imageClass}`}>
                {item.image ? <img src={item.image} alt="" /> : null}
              </span>
            </article>
          ))}
        </div>
        <div className="partner-line" aria-label="파트너 브랜드">
          {partners.map((partner) => (
            <span key={partner.name} className={partner.className}>
              {partner.name}
            </span>
          ))}
        </div>
      </section>

      <PlatformOrbit items={platformItems} />

      <section id="impact" className="impact-dashboard-section screen-section">
        <SectionHeading
          title={
            <>
              데이터로 증명하는 <em>임팩트</em>
            </>
          }
          desc="에코반의 활동은 캠페인 참여, 탄소 저감, 리포트 발행까지 하나의 데이터 흐름으로 기록됩니다."
        />
        <div className="impact-kpi-grid">
          {impactKpis.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.label} className="impact-kpi-card">
                <Icon size={34} weight="duotone" />
                <strong>
                  {item.value} <span>{item.unit}</span>
                </strong>
                <p>{item.label}</p>
              </article>
            );
          })}
        </div>
        <div className="impact-analytics">
          <article className="impact-card trend-panel">
            <div className="trend-top">
              <div className="trend-title">
                <h3>누적 탄소저감량 추이</h3>
                <strong>
                  12,458 <span>tCO₂e</span>
                </strong>
              </div>
              <span className="trend-badge">+18% 상승 (전월대비)</span>
            </div>
            <div className="trend-chart" aria-label="누적 탄소저감량 상승 추이">
              <div className="trend-axis" aria-hidden="true">
                <span>14K</span>
                <span>10.5K</span>
                <span>7K</span>
                <span>3.5K</span>
                <span>0K</span>
              </div>
              <div className="trend-plot">
                <svg viewBox="0 0 1000 320" preserveAspectRatio="none" aria-hidden="true">
                  <polyline points="0,272 90,246 170,214 260,198 350,158 440,148 530,112 620,94 710,72 800,62 900,48 1000,26" />
                  {[0, 90, 170, 260, 350, 440, 530, 620, 710, 800, 900, 1000].map((cx, index) => {
                    const cy = [272, 246, 214, 198, 158, 148, 112, 94, 72, 62, 48, 26][index];
                    return <circle key={cx} cx={cx} cy={cy} r="7" />;
                  })}
                </svg>
              </div>
            </div>
          </article>
          <article className="impact-card donut-panel">
            <h3>분야별 탄소저감 비중</h3>
            <div className="donut-wrap">
              <span>
                <img src="/assets/index2/dashboard-icon-leaf.svg" alt="" />
              </span>
            </div>
            <div className="donut-legend">
              <span>
                <i style={{ "--dot": "#a7b58d" } as CSSProperties} />
                친환경 소비 <b>38%</b>
              </span>
              <span>
                <i style={{ "--dot": "#5c895e" } as CSSProperties} />
                에너지 절감 <b>27%</b>
              </span>
              <span>
                <i style={{ "--dot": "#2f5639" } as CSSProperties} />
                나무 심기 <b>14%</b>
              </span>
              <span>
                <i style={{ "--dot": "#d8a46d" } as CSSProperties} />
                순환 캠페인 <b>15%</b>
              </span>
            </div>
          </article>
          <article className="impact-card map-panel">
            <div className="map-heading">
              <h3>활동 지역 분포</h3>
              <p>브랜드 거점을 중심으로 실행 캠페인이 확산되고 있습니다.</p>
            </div>
            <div className="map-visual">
              <img src="/assets/index2/dashboard-region-map-balanced.png" alt="세계 지도 위 활동 지역 분포" />
            </div>
            <div className="map-copy">
              <div className="map-density-list">
                {mapDensity.map((item) => (
                  <span className="map-density-row" key={item.region}>
                    <span>{item.region}</span>
                    <i style={{ "--w": item.width, "--c": item.color } as CSSProperties} />
                    <b>{item.level}</b>
                  </span>
                ))}
              </div>
              <div className="map-legend">
                <span>
                  <i style={{ "--dot": "#00604d" } as CSSProperties} />
                  높음
                </span>
                <span>
                  <i style={{ "--dot": "#43a871" } as CSSProperties} />
                  보통
                </span>
                <span>
                  <i style={{ "--dot": "#a8cf8b" } as CSSProperties} />
                  낮음
                </span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="stories" className="stories-section screen-section">
        <SectionHeading
          eyebrow="Campaign Stories"
          title="실제 변화가 만들어진 이야기"
          desc="다양한 브랜드가 에코반과 함께 실행 가능한 지속가능성 캠페인을 만들고 있습니다."
        />
        <div className="story-grid">
          <article className="case-card">
            <span>FEATURED CASE</span>
            <h3>패션 브랜드 오어그린의 탄소중립 여정</h3>
            <p>데이터 기반 캠페인으로 탄소 배출 41%를 줄이고, 고객 참여를 높였습니다.</p>
            <a href="#">
              자세히 보기 <ArrowRight size={16} weight="bold" />
            </a>
          </article>
          <div className="story-stack">
            <article className="report-card">
              <div>
                <span>IMPACT REPORT</span>
                <h3>2026 지속가능성 트렌드 리포트</h3>
                <p>마케팅 리더를 위한 핵심 인사이트를 정리했습니다.</p>
              </div>
              <img src="/assets/index2/report-cover-bg.png" alt="" />
            </article>
            <article className="interview-card">
              <span>BRAND INTERVIEW</span>
              <h3>브랜드 성장 인터뷰</h3>
              <p>지속가능한 성장을 이룬 리더들의 인사이트</p>
            </article>
          </div>
        </div>
      </section>

      <section id="journey" className="journey-section screen-section">
        <SectionHeading
          title="지속가능한 성장을 위한 여정"
          desc="에코반과 함께하는 여섯 단계의 성장 프로세스"
        />
        <div className="step-line">
          {journeySteps.map((item) => (
            <article key={item.title}>
              <img src={item.icon} alt="" />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="resources" className="resources-section screen-section">
        <article className="library-panel">
          <SectionHeading
            eyebrow="Resource Library"
            title="리소스 라이브러리"
            desc="지속가능성에 대한 리포트, 가이드, 인터뷰를 확인하세요."
          />
          <div className="tabs">
            <span>전체</span>
            <span>리포트</span>
            <span>인사이트</span>
            <span>가이드</span>
            <span>웨비나</span>
          </div>
          <div className="resource-list">
            {resources.map((item) => (
              <article key={item.title}>
                <img src={item.image} alt="" />
                <span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </span>
              </article>
            ))}
          </div>
        </article>
        <article className="newsletter-panel">
          <div>
            <h2>지속가능한 브랜드 인사이트를 매주 받아보세요</h2>
            <p>최신 트렌드, 리포트, 캠페인 소식을 가장 먼저 전달드립니다.</p>
          </div>
          <form className="subscribe">
            <label htmlFor="email">이메일 주소</label>
            <div>
              <input id="email" type="email" placeholder="contact@ecobahn.com" />
              <button type="submit">구독하기</button>
            </div>
          </form>
        </article>
      </section>

      <section className="final-cta">
        <h2>
          지금, 에코반으로
          <br />
          지속가능한 성장을 시작하세요
        </h2>
        <p>데이터와 기술, 행동이 연결될 때 진짜 변화가 시작됩니다.</p>
        <div>
          <a href="#">캠페인 시작하기</a>
          <a href="#">인증 문의하기</a>
          <a href="#">플랜 살펴보기</a>
        </div>
      </section>

      <footer id="footer" className="footer">
        <div>
          <a className="brand" href="#" aria-label="Ecobahn home">
            <span className="brand-mark">
              <img src="/assets/index2/ecobahn-logo-mark.png" alt="" />
            </span>
            <span>Ecobahn</span>
          </a>
          <p>브랜드와 기업을 연결하는 ESG Growth Platform</p>
        </div>
        <nav aria-label="푸터 메뉴">
          <span>
            <strong>제품</strong>
            <a href="#">ESG 캠페인</a>
            <a href="#">저탄소 인증센터</a>
            <a href="#">AI 스튜디오</a>
          </span>
          <span>
            <strong>리소스</strong>
            <a href="#">리포트</a>
            <a href="#">인사이트</a>
            <a href="#">가이드</a>
          </span>
          <span>
            <strong>회사</strong>
            <a href="#">About</a>
            <a href="#">파트너</a>
            <a href="#">채용</a>
          </span>
          <span>
            <strong>문의</strong>
            <a href="#">help@ecobahn.com</a>
            <a href="#">02-1234-5678</a>
            <a href="#">평일 09:00 - 18:00</a>
          </span>
        </nav>
      </footer>
    </main>
  );
}
