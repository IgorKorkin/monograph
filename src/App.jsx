import { useEffect, useState } from "react";

const asset = (name) => `${import.meta.env.BASE_URL}${name}`;

const pdfReleaseUrl =
  "https://github.com/IgorKorkin/monograph/releases/download/monograph-2026/korkin-monograph.pdf";
const pdfViewerUrl = asset("korkin-monograph.pdf");

const marketplaceLinks = {
  litres:
    "https://www.litres.ru/book/igor-korkin/zaschita-yadra-operacionnyh-sistem-v-usloviyah-protivodeystviy-74604981/",
  infra:
    "https://infra-m.ru/catalog/informatika_vychislitelnaya_tekhnika/zashchita_yadra_operatsionnykh_sistem_v_usloviyakh_protivodeystviya/",
  ozon:
    "https://www.ozon.ru/product/zashchita-yadra-operatsionnyh-sistem-v-usloviyah-protivodeystviya-4030175118/",
  wb: "https://www.wildberries.ru/catalog/980328161/detail.aspx?targetUrl=GP",
  yandexMarket:
    "https://market.yandex.ru/card/zashchita-yadra-operatsionnykh-sistem-v-usloviyakh-protivodeystviya-monografiyakorkin-i-yu-m-nits-infra-m2026-488-s16pereplet-7bts/5666301666?do-waremd5=cymUIlw809sRHomSS_s_NQ&nid=20598950&utm_medium=sharing&ogV=188&isComfortPlus=false",
  googleBooks: "https://books.google.ru/books/about?id=sJD1EQAAQBAJ",
};

const content = {
  ru: {
    nav: {
      about: "О КНИГЕ",
      preview: "ОБЛОЖКА",
      contents: "СОДЕРЖАНИЕ",
      author: "АВТОР",
    },
    badge: "OS Security as a Science",
    subtitle:
      "Монография о защите ядра Windows от низкоуровневых угроз: скрытых гипервизорах, атаках драйверов, гипервизорных архитектурах защиты и мониторинге памяти в условиях активного противодействия.",
    by: "Игорь Коркин · кандидат технических наук",
    buttons: {
      read: "ZNANIUM",
      litres: "ЛИТРЕС",
      googleBooks: "GOOGLE BOOKS",
      openPdf: "ОТКРЫТЬ PDF",
      downloadPdf: "СКАЧАТЬ PDF",
    },
    tags: [
      "Windows Kernel",
      "VT-x / EPT",
      "Hidden Hypervisors",
      "Memory Monitoring",
      "BYOVD / Rootkits",
    ],
    stats: [
      { value: "15", label: "лет исследований и практической работы" },
      { value: "50", label: "научных работ, включая статьи, патент и доклады" },
      { value: "30", label: "международных докладов на конференциях" },
      { value: "1", label: "монография, объединяющая авторскую исследовательскую линию" },
    ],
    sectionTitles: {
      about: "О монографии",
      topics: "Ключевые направления",
      focus: "Практический фокус",
      author: "Об ",
      authorAccent: "авторе",
      inside: "Содержание ",
      insideAccent: "монографии",
    },
    aboutText:
      "Монография посвящена защите ядра Windows от сложных низкоуровневых угроз. Исследование сосредоточено на двух взаимосвязанных направлениях: защите памяти ядра от манипуляций со стороны драйверов и обнаружении скрытых гипервизоров, построенных на базе аппаратной виртуализации.",
    topics: [
      "Архитектура ядра Windows и эволюция встроенных механизмов защиты ОС.",
      "Анализ руткит-техник и методов обнаружения с позиции безопасности.",
      "Гипервизорные технологии мониторинга и защиты памяти ядра.",
      "Выявление скрытых гипервизоров в условиях активного противодействия.",
    ],
    focusText:
      "Книга объединяет анализ угроз безопасности ядра Windows, гипервизорные методы защиты памяти и практические подходы к выявлению скрытых гипервизоров в условиях активного противодействия.",
    authorName: "Игорь Юрьевич Коркин",
    authorRole: "ИССЛЕДОВАТЕЛЬ И АВТОР",
    authorBio:
      "Кандидат технических наук, выпускник НИЯУ МИФИ. Исследователь и системный программист в области защиты операционных систем, гипервизоров и низкоуровневых киберугроз. Участник международных проектов в Huawei Technologies и Binarly, автор более 50 научных работ, патента и международных докладов.",
    authorTags: [
      "Исследования безопасности ОС",
      "Гипервизоры и руткиты",
      "Продвинутые угрозы",
    ],
    marketplace: {
      title: "Книга доступна на маркетплейсах",
      digitalTitle: "Электронная версия доступна бесплатно:",
      soldOut: "ПЕЧАТНЫЙ ТИРАЖ РАСПРОДАН",
      infra: "ИНФРА-М",
      ozon: "Ozon",
      wb: "Wildberries",
      yandexMarket: "Yandex.Маркет",
    },
    insideCards: [
      {
        title: "Раздел 1",
        text: "Архитектура ядра Windows, встроенные механизмы защиты, руткит-техники и методы сокрытия исполнимых объектов.",
      },
      {
        title: "Раздел 2",
        text: "Гипервизорные решения для мониторинга и защиты памяти ядра: MemoryMonRWX, AllMemPro и MemoryRanger.",
      },
      {
        title: "Раздел 3",
        text: "Методы обнаружения скрытых гипервизоров на основе анализа характеристик времени выполнения инструкций.",
      },
    ],
  },
  en: {
    nav: {
      about: "ABOUT",
      preview: "PREVIEW",
      contents: "CONTENTS",
      author: "AUTHOR",
    },
    badge: "OS Security as a Science",
    subtitle:
      "A monograph on Windows kernel protection against low-level threats: hidden hypervisors, driver-based attacks, hypervisor-based defensive architectures, and memory monitoring under active countermeasures.",
    by: "Igor Korkin · Ph.D.",
    buttons: {
      read: "ZNANIUM",
      litres: "LITRES",
      googleBooks: "GOOGLE BOOKS",
      openPdf: "OPEN PDF",
      downloadPdf: "DOWNLOAD PDF",
    },
    tags: [
      "Windows Kernel",
      "VT-x / EPT",
      "Hidden Hypervisors",
      "Memory Monitoring",
      "BYOVD / Rootkits",
    ],
    stats: [
      { value: "15", label: "years of research and practical work" },
      { value: "50", label: "scholarly works, including papers, a patent, and talks" },
      { value: "30", label: "international conference talks" },
      { value: "1", label: "monograph combining the author's research line" },
    ],
    sectionTitles: {
      about: "About the monograph",
      topics: "Key topics",
      focus: "Practical focus",
      author: "Meet the ",
      authorAccent: "Author",
      inside: "Inside the ",
      insideAccent: "Book",
    },
    aboutText:
      "The monograph addresses protection of the Windows kernel against sophisticated low-level threats. The research is organized around two interconnected directions: kernel-memory protection against driver-based manipulation and detection of hidden hypervisors leveraging hardware virtualization.",
    topics: [
      "Windows kernel architecture and the evolution of built-in defenses.",
      "Malware hiding techniques, rootkit approaches, and detection methods.",
      "Hypervisor-based monitoring and kernel-memory protection.",
      "Detection of stealth hypervisors under active adversarial countermeasures.",
    ],
    focusText:
      "The book combines Windows kernel threat analysis, hypervisor-based memory protection, and practical approaches to detecting stealth hypervisors under active countermeasures.",
    authorName: "Igor Yurievich Korkin",
    authorRole: "RESEARCHER & AUTHOR",
    authorBio:
      "Ph.D. in Cybersecurity, graduate of NRNU MEPhI. Security researcher and systems programmer specializing in operating-system protection, hypervisors, and low-level cyber threats. Participated in international projects at Huawei Technologies and Binarly and authored 50+ scholarly works, a patent, and international conference talks.",
    authorTags: [
      "OS Security Research",
      "Hypervisors & Rootkits",
      "Advanced Threats",
    ],
    marketplace: {
      title: "The book is available on major marketplaces",
      digitalTitle: "Digital edition is available for free:",
      soldOut: "PRINT EDITION SOLD OUT",
      infra: "INFRA-M",
      ozon: "Ozon",
      wb: "Wildberries",
      yandexMarket: "Yandex.Market",
    },
    insideCards: [
      {
        title: "Part I",
        text: "Windows kernel architecture, built-in security mechanisms, rootkit techniques, and hiding methods.",
      },
      {
        title: "Part II",
        text: "Hypervisor-based solutions for monitoring and protecting kernel memory: MemoryMonRWX, AllMemPro, and MemoryRanger.",
      },
      {
        title: "Part III",
        text: "Detection of stealth hypervisors through statistical analysis of instruction execution time characteristics.",
      },
    ],
  },
};

export default function App() {
  const [lang, setLang] = useState("ru");
  const t = content[lang];
  const [lifetimeStats, setLifetimeStats] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(asset("lifetime-stats.json"), { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Statistics unavailable");
        return response.json();
      })
      .then((data) => {
        if ([data.visitors, data.downloads].every((value) => Number.isSafeInteger(value) && value >= 0)) {
          setLifetimeStats(data);
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <>
      <style>{`
        :root {
          --bg: #060b12;
          --bg-2: rgba(8, 16, 28, 0.82);
          --panel: rgba(8, 16, 28, 0.72);
          --text: #e7eef8;
          --text-soft: #aab6c8;
          --accent: #48d3ff;
          --mono: "JetBrains Mono", monospace;
          --sans: "Space Grotesk", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          --shadow: 0 0 0 1px rgba(108, 173, 214, 0.10), 0 12px 40px rgba(0, 0, 0, 0.35);
        }

        @font-face {
          font-family: "ConthraxLocal";
          src: url("${asset("conthrax-sb.ttf")}") format("truetype");
          font-weight: 600;
          font-style: normal;
          font-display: swap;
        }

        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          color: var(--text);
          font-family: var(--sans);
          min-height: 100vh;
          overflow-x: hidden;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        .app {
          min-height: 100vh;
          position: relative;
        }

        .app::before {
          content: "";
          position: fixed;
          inset: 0;
          pointer-events: none;
          background:
            radial-gradient(circle at 50% 20%, rgba(72, 211, 255, 0.06), transparent 24%);
          mix-blend-mode: screen;
          opacity: 0.75;
        }

        .container {
          width: min(1280px, calc(100% - 48px));
          margin: 0 auto;
        }

        .header {
          position: sticky;
          top: 0;
          z-index: 20;
          border-bottom: 1px solid rgba(108, 173, 214, 0.08);
          backdrop-filter: blur(10px);
          background: rgba(5, 10, 17, 0.82);
        }

        .header-inner {
          display: flex;
          align-items: center;
          min-height: 60px;
        }

        .nav {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 24px;
          flex-wrap: wrap;
        }

        .nav a {
          position: relative;
          font-family: var(--mono);
          font-size: 0.88rem;
          letter-spacing: 0.16em;
          color: var(--text-soft);
          text-transform: uppercase;
          transition: color 0.2s ease;
        }

        .nav a:hover {
          color: var(--accent);
        }

        .nav a.active {
          color: var(--accent);
        }

        .nav a.active::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: -10px;
          height: 2px;
          background: var(--accent);
          box-shadow: 0 0 12px rgba(72, 211, 255, 0.35);
        }

        .lang-switch {
          display: flex;
          gap: 10px;
          margin-left: auto;
        }

        .lang-btn {
          width: 40px;
          height: 40px;
          border-radius: 999px;
          border: 1px solid rgba(108, 173, 214, 0.16);
          background: rgba(8, 16, 28, 0.72);
          color: var(--text-soft);
          font-family: var(--mono);
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .lang-btn:hover {
          border-color: rgba(72, 211, 255, 0.35);
          color: var(--accent);
        }

        .lang-btn.active {
          color: var(--accent);
          border-color: rgba(72, 211, 255, 0.28);
          box-shadow: 0 0 0 1px rgba(72, 211, 255, 0.08), inset 0 0 24px rgba(72, 211, 255, 0.03);
        }

        .hero {
          padding: 56px 0 18px;
          text-align: center;
        }

        .domain-wordmark {
          margin: 0 0 22px;
          text-align: center;
        }

        .domain-wordmark a {
          display: inline-block;
          max-width: 100%;
          font-family: "Poiret One", var(--sans);
          font-size: clamp(1rem, 1.65vw, 1.375rem);
          font-weight: 400;
          letter-spacing: 0.14em;
          line-height: 1.5;
          color: #c5d1db;
          transition: color 0.2s ease;
          overflow-wrap: anywhere;
        }

        .domain-wordmark a:hover {
          color: var(--accent);
        }

        .domain-wordmark a:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 5px;
        }

        @media (max-width: 600px) {
          .domain-wordmark {
            margin-bottom: 18px;
          }

          .domain-wordmark a {
            font-size: 1rem;
            letter-spacing: 0.10em;
          }
        }

        .book-strip {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          margin-bottom: 34px;
          position: relative;
        }

        .cover {
          border-radius: 10px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.08);
          background: transparent;
          box-shadow: none;
          transition: transform 0.25s ease;
          transform-origin: center center;
          cursor: pointer;
        }

        .cover:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 6px;
        }

        .cover:hover {
          transform: scale(1.035);
        }

        .cover--full {
          width: min(100%, 780px);
        }

        .cover img {
          display: block;
          width: 100%;
          height: auto;
        }

        .hero-text {
          max-width: 1100px;
          margin: 0 auto;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 18px;
          margin-bottom: 18px;
          font-family: var(--mono);
          font-size: 0.86rem;
          text-transform: uppercase;
          letter-spacing: 0.26em;
          color: var(--accent);
        }

        .hero-badge::before,
        .hero-badge::after {
          content: "";
          width: 56px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(72, 211, 255, 0.55), transparent);
        }

        .hero-title {
          margin: 0 auto 22px;
          max-width: 25ch;
          font-family: "ConthraxLocal", var(--sans);
          font-size: clamp(1.45rem, 2.45vw, 2.7rem);
          line-height: 1.28;
          letter-spacing: 0.01em;
          font-weight: 600;
          text-wrap: balance;
        }

        .hero-title .accent {
          color: var(--accent);
          text-shadow: 0 0 20px rgba(72, 211, 255, 0.18);
        }

        .hero-subtitle {
          margin: 0 auto 18px;
          max-width: 980px;
          color: var(--text-soft);
          font-size: clamp(1.02rem, 1.28vw, 1.22rem);
          line-height: 1.82;
        }

        .hero-by {
          margin-bottom: 18px;
          font-family: var(--mono);
          font-size: 0.98rem;
          color: var(--text);
          font-weight: 600;
        }

        .button-row {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 14px;
          margin-bottom: 22px;
        }

        .btn {
          min-width: 180px;
          height: 52px;
          padding: 0 20px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          border: 1px solid rgba(108, 173, 214, 0.18);
          background: rgba(11, 17, 27, 0.72);
          color: var(--text);
          font-family: var(--mono);
          font-size: 0.95rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          box-shadow: var(--shadow);
          transition: all 0.2s ease;
        }

        .btn:hover {
          transform: translateY(-1px);
          border-color: rgba(72, 211, 255, 0.35);
          color: var(--accent);
        }

        .btn-primary {
          color: var(--accent);
          border-color: rgba(72, 211, 255, 0.28);
          background: linear-gradient(180deg, rgba(28, 50, 69, 0.88), rgba(10, 19, 29, 0.88));
          box-shadow:
            0 0 0 1px rgba(72, 211, 255, 0.08),
            0 8px 36px rgba(0,0,0,0.35),
            inset 0 0 24px rgba(72, 211, 255, 0.05);
        }

        .tag-row {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
        }

        .tag {
          padding: 8px 14px;
          border-radius: 999px;
          border: 1px solid rgba(72, 211, 255, 0.16);
          background: rgba(12, 24, 36, 0.55);
          color: var(--accent);
          font-family: var(--mono);
          font-size: 0.84rem;
          letter-spacing: 0.03em;
          white-space: nowrap;
        }

        .section {
          padding: 54px 0 0;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-bottom: 46px;
        }

        .card {
          background: var(--panel);
          border: 1px solid rgba(108, 173, 214, 0.14);
          border-radius: 24px;
          box-shadow: var(--shadow);
        }

        .stat-card {
          padding: 26px 22px;
          text-align: center;
        }

        .stat-card .value {
          font-size: 3rem;
          font-weight: 700;
          line-height: 1;
          color: var(--accent);
          margin-bottom: 10px;
        }

        .stat-card .label {
          color: var(--text-soft);
          font-size: 0.98rem;
          line-height: 1.7;
        }

        .info-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .info-card {
          padding: 28px 26px;
          min-height: 250px;
        }

        .info-card h3 {
          margin: 0 0 18px;
          font-size: 1.08rem;
          line-height: 1.4;
        }

        .info-card p,
        .info-card li {
          color: var(--text-soft);
          font-size: 1rem;
          line-height: 1.82;
        }

        .info-card ul {
          margin: 0;
          padding-left: 20px;
        }

        .section-title {
          margin: 0 0 24px;
          text-align: center;
          font-size: clamp(1.7rem, 3.2vw, 2.45rem);
          line-height: 1.12;
          font-weight: 700;
          letter-spacing: -0.03em;
        }

        .section-title .accent {
          color: var(--accent);
        }

        .author-section-title {
          margin: 0 0 24px;
          text-align: center;
          font-size: clamp(1.7rem, 3.2vw, 2.45rem);
          line-height: 1.12;
          font-weight: 700;
          letter-spacing: -0.03em;
        }

        .author-section-title .accent {
          color: var(--accent);
        }

        .author-single-wrap {
          display: flex;
          justify-content: center;
          width: 100%;
        }

        .author-card--single {
          width: 100%;
          max-width: 600px;
          margin: 0 auto;
        }

        .author-card {
          border-radius: 28px;
          padding: 34px 28px 30px;
          text-align: center;
          transition:
            transform 0.22s ease,
            box-shadow 0.22s ease,
            border-color 0.22s ease,
            background 0.22s ease;
        }

        .author-card:hover {
          transform: translateY(-2px);
          border-color: rgba(72, 211, 255, 0.28);
          box-shadow:
            0 0 0 1px rgba(72, 211, 255, 0.10),
            0 0 36px rgba(72, 211, 255, 0.10),
            0 16px 42px rgba(0, 0, 0, 0.38);
        }

        .author-photo-wrap {
          width: 132px;
          height: 132px;
          margin: 0 auto 20px;
          border-radius: 999px;
          padding: 3px;
          background: linear-gradient(180deg, rgba(72, 211, 255, 0.32), rgba(72, 211, 255, 0.08));
          box-shadow: 0 0 0 1px rgba(72, 211, 255, 0.08);
          transition: box-shadow 0.22s ease, transform 0.22s ease;
        }

        .author-card:hover .author-photo-wrap {
          box-shadow:
            0 0 0 1px rgba(72, 211, 255, 0.16),
            0 0 24px rgba(72, 211, 255, 0.16);
          transform: translateY(-1px);
        }

        .author-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 999px;
          display: block;
          background: rgba(18, 31, 46, 0.65);
        }

        .author-card h3 {
          margin: 0 0 12px;
          font-size: 1.95rem;
        }

        .role {
          margin: 0 0 22px;
          color: var(--accent);
          font-family: var(--mono);
          font-size: 0.92rem;
          letter-spacing: 0.20em;
          text-transform: uppercase;
        }

        .author-bio {
          color: var(--text-soft);
          font-size: 0.98rem;
          line-height: 1.82;
          margin: 0 auto;
          max-width: 560px;
          text-align: center;
        }

        .social-row {
          display: flex;
          justify-content: center;
          gap: 14px;
          margin-top: 8px;
        }

        .social-btn {
          width: 54px;
          height: 54px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          border: 1px solid rgba(108, 173, 214, 0.14);
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-soft);
          transition: all 0.2s ease;
        }

        .social-btn:hover {
          color: var(--accent);
          border-color: rgba(72, 211, 255, 0.32);
          background: rgba(72, 211, 255, 0.06);
          transform: translateY(-1px);
        }

        .social-btn:focus-visible,
        .marketplace-link:focus-visible {
          outline: 2px solid rgba(72, 211, 255, 0.72);
          outline-offset: 4px;
        }

        .marketplace-panel {
          margin-top: 22px;
        }

        .marketplace-panel .button-row {
          margin-bottom: 0;
        }

        .marketplace-title {
          margin: 0 0 16px;
          color: var(--text-soft);
          font-family: var(--mono);
          font-size: 0.8rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }

        .marketplace-title--sold-out {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .marketplace-title-text {
          text-decoration: line-through;
          text-decoration-thickness: 1px;
        }

        .sold-out {
          color: #ff6b6b;
          font-weight: 700;
          text-decoration: none;
        }

        .marketplace-row {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .marketplace-link {
          min-width: 160px;
          min-height: 58px;
          padding: 12px 18px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          border: 1px solid rgba(108, 173, 214, 0.14);
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.02)),
            rgba(11, 17, 27, 0.72);
          color: var(--text);
          box-shadow: var(--shadow);
          transition:
            transform 0.2s ease,
            border-color 0.2s ease,
            background 0.2s ease,
            box-shadow 0.2s ease;
        }

        .marketplace-link:hover {
          transform: translateY(-1px);
          border-color: rgba(72, 211, 255, 0.32);
          background:
            linear-gradient(180deg, rgba(72, 211, 255, 0.10), rgba(72, 211, 255, 0.03)),
            rgba(11, 17, 27, 0.8);
          box-shadow:
            0 0 0 1px rgba(72, 211, 255, 0.08),
            0 12px 32px rgba(0, 0, 0, 0.28);
        }

        .marketplace-link--text {
          font-family: var(--mono);
          font-size: 0.92rem;
          font-weight: 600;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }

        #contents {
          scroll-margin-top: 96px;
        }

        #author {
          padding-bottom: 100px;
        }

        @media (max-width: 1080px) {
          .stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .info-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 840px) {
          .container {
            width: min(100% - 24px, 1280px);
          }

          .header-inner {
            padding: 10px 0;
          }

          .nav {
            width: 100%;
            justify-content: space-between;
            gap: 14px;
          }

          .cover--full {
            width: 100%;
          }

          .hero {
            padding-top: 32px;
          }

          .hero-title {
            max-width: 14ch;
          }

          .hero-subtitle {
            font-size: 1rem;
            line-height: 1.8;
          }

          .btn {
            min-width: 150px;
            width: 100%;
          }

          .marketplace-link {
            width: 100%;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .section-title {
            font-size: 2.2rem;
          }

          .author-card--single {
            max-width: 100%;
          }

          #contents {
            scroll-margin-top: 170px;
          }
        }
      `}</style>

      <div className="app">
        <header className="header">
          <div className="container header-inner">
            <nav className="nav">
              <a href="#preview" className="active">{t.nav.preview}</a>
              <a href="#about">{t.nav.about}</a>
              <a href="#contents">{t.nav.contents}</a>
              <a href="#author">{t.nav.author}</a>

              <div className="lang-switch">
                <button
                  className={`lang-btn ${lang === "ru" ? "active" : ""}`}
                  onClick={() => setLang("ru")}
                  type="button"
                >
                  RU
                </button>
                <button
                  className={`lang-btn ${lang === "en" ? "active" : ""}`}
                  onClick={() => setLang("en")}
                  type="button"
                >
                  EN
                </button>
              </div>
            </nav>
          </div>
        </header>

        <main>
          <section className="hero">
            <div className="container">
              <div className="domain-wordmark">
                <a href="https://защита-ядра.рф/" aria-label="Защита-ядра.рф — короткий адрес монографии">
                  ЗАЩИТА-ЯДРА.РФ
                </a>
              </div>
              <div className="book-strip" id="preview">
                <figure
                  className="cover cover--full"
                  role="link"
                  tabIndex={0}
                  onClick={() => window.open("https://znanium.ru/read?id=481477", "_blank", "noopener,noreferrer")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      window.open("https://znanium.ru/read?id=481477", "_blank", "noopener,noreferrer");
                    }
                  }}
                  aria-label={
                    lang === "ru"
                      ? "Открыть страницу монографии на Znanium"
                      : "Open the monograph page on Znanium"
                  }
                >
                  <img
                    src="/monograph/og-cover-800.webp"
                    srcSet="
                        /monograph/og-cover-600.webp 600w,
                        /monograph/og-cover-800.webp 800w,
                        /monograph/og-cover-1600.webp 1600w
                      "
                    sizes="(max-width: 700px) 92vw, 800px"
                    width="800"
                    height="544"
                    alt="Игорь Коркин — Защита ядра операционных систем в условиях противодействия, монография"
                    fetchPriority="high"
                  />
                </figure>
              </div>

              <div className="hero-text">
                <div className="hero-badge">{t.badge}</div>

                <h1 className="hero-title">
                  {lang === "ru" ? (
                    <>
                      <span className="accent">Защита ядра</span>
                      <br />
                      операционных систем
                      <br />в условиях противодействия
                    </>
                  ) : (
                    <>
                      <span className="accent">Kernel Protection</span>
                      <br />
                      of Operating Systems
                      <br />
                      Under Countermeasures
                    </>
                  )}
                </h1>

                <p className="hero-subtitle">{t.subtitle}</p>
                <div className="hero-by">{t.by}</div>

                <div className="marketplace-panel">
                  <p className="marketplace-title">{t.marketplace.digitalTitle}</p>

                  <div className="button-row">
                    <a
                      className="btn btn-primary"
                      href="https://znanium.ru/read?id=481477"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.buttons.read}
                    </a>

                    <a
                      className="btn btn-primary"
                      href={marketplaceLinks.litres}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.buttons.litres}
                    </a>

                    <a
                      className="btn btn-primary"
                      href={marketplaceLinks.googleBooks}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.buttons.googleBooks}
                    </a>

                    <a
                      className="btn btn-primary"
                      href={pdfViewerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.buttons.openPdf}
                    </a>

                    <a
                      className="btn btn-primary"
                      href={pdfReleaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.buttons.downloadPdf}
                    </a>

                  </div>
                </div>

                <div className="marketplace-panel">
                  <div className="marketplace-title marketplace-title--sold-out">
                    <span className="marketplace-title-text">{t.marketplace.title}</span>
                    <span className="sold-out">{t.marketplace.soldOut}</span>
                  </div>

                  <div className="marketplace-row">
                    <a
                      className="marketplace-link marketplace-link--text"
                      href={marketplaceLinks.infra}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.marketplace.infra}
                      title={t.marketplace.infra}
                    >
                      <span>{t.marketplace.infra}</span>
                    </a>

                    <a
                      className="marketplace-link marketplace-link--text"
                      href={marketplaceLinks.ozon}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.marketplace.ozon}
                      title={t.marketplace.ozon}
                    >
                      <span>{t.marketplace.ozon}</span>
                    </a>

                    <a
                      className="marketplace-link marketplace-link--text"
                      href={marketplaceLinks.wb}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.marketplace.wb}
                      title={t.marketplace.wb}
                    >
                      <span>{t.marketplace.wb}</span>
                    </a>

                    <a
                      className="marketplace-link marketplace-link--text"
                      href={marketplaceLinks.yandexMarket}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t.marketplace.yandexMarket}
                      title={t.marketplace.yandexMarket}
                    >
                      <span>{t.marketplace.yandexMarket}</span>
                    </a>

                  </div>
                </div>

                <div className="tag-row">
                  {t.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="section" id="about">
            <div className="container">
              <div className="stats-grid">
                {t.stats.map((item) => (
                  <div className="stat-card card" key={item.value + item.label}>
                    <div className="value">{item.value}</div>
                    <div className="label">{item.label}</div>
                  </div>
                ))}
              </div>

              <div className="info-grid">
                <article className="info-card card">
                  <h3>{t.sectionTitles.about}</h3>
                  <p>{t.aboutText}</p>
                </article>

                <article className="info-card card">
                  <h3>{t.sectionTitles.topics}</h3>
                  <ul>
                    {t.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                </article>

                <article className="info-card card">
                  <h3>{t.sectionTitles.focus}</h3>
                  <p>{t.focusText}</p>
                </article>
              </div>
            </div>
          </section>

          <section className="section" id="contents">
            <div className="container">
              <h2 className="section-title">
                {t.sectionTitles.inside}
                <span className="accent">{t.sectionTitles.insideAccent}</span>
              </h2>

              <div className="info-grid">
                {t.insideCards.map((card) => (
                  <article className="info-card card" key={card.title}>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section" id="author">
            <div className="container">
              <h2 className="author-section-title">
                {t.sectionTitles.author}
                <span className="accent">{t.sectionTitles.authorAccent}</span>
              </h2>

              <div className="author-single-wrap">
                <article className="author-card card author-card--single">
                  <div className="author-photo-wrap">
                    <img
                      className="author-photo"
                      src={asset("igor.korkin.photo.webp")}
                      alt={lang === "ru" ? "Фотография Игоря Коркина" : "Photo of Igor Korkin"}
                    />
                  </div>

                  <h3>{t.authorName}</h3>
                  <p className="role">{t.authorRole}</p>

                  <p className="author-bio">{t.authorBio}</p>

                  <div
                    className="tag-row"
                    style={{ justifyContent: "center", marginTop: 18, marginBottom: 20 }}
                  >
                    {t.authorTags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="social-row">
                    <a
                      className="social-btn"
                      href="http://x.com/igorkorkin"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="X profile"
                      title="X"
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    </a>

                    <a
                      className="social-btn"
                      href="https://www.linkedin.com/in/korkinigor/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn profile"
                      title="LinkedIn"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect width="4" height="12" x="2" y="9" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </a>

                    <a
                      className="social-btn"
                      href="http://igorkorkin.github.io/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Website"
                      title="Website"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                        <path d="M2 12h20" />
                      </svg>
                    </a>
                  </div>

                </article>
              </div>
            </div>
          </section>

        </main>
          {lifetimeStats && (
            <footer className="container" style={{ padding: "24px 16px 40px", textAlign: "center", fontFamily: "var(--mono)", color: "var(--text-soft)", borderTop: "1px solid rgba(108, 173, 214, 0.14)" }}
              aria-label={lang === "ru" ? "Статистика за всё время" : "Lifetime statistics"}
              title={lang === "ru" ? "Посетители по Метрике; скачивания через GitHub Releases" : "Metrica visitors; GitHub Releases downloads"}>
              <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "20px 48px" }}>
                <div>
                  <strong style={{ display: "block", color: "var(--accent)", fontSize: "1.6rem", fontVariantNumeric: "tabular-nums" }}>{lifetimeStats.visitors.toLocaleString(lang)}</strong>
                  <span style={{ fontSize: "0.8rem" }}>{lang === "ru" ? "посетителей" : "visitors"}</span>
                </div>
                <div>
                  <strong style={{ display: "block", color: "var(--accent)", fontSize: "1.6rem", fontVariantNumeric: "tabular-nums" }}>{lifetimeStats.downloads.toLocaleString(lang)}</strong>
                  <span style={{ fontSize: "0.8rem" }}>{lang === "ru" ? "скачиваний PDF (GitHub)" : "PDF downloads (GitHub)"}</span>
                </div>
              </div>
              <div style={{ marginTop: 12, fontSize: "0.75rem" }}>{lang === "ru" ? "за всё время" : "all time"}</div>
            </footer>
          )}
      </div>
    </>
  );
}
