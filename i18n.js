const pDict = {
  "Портфолио исследований • @tulpsred": { en: "Research Portfolio • @tulpsred", pt: "Portfólio de Pesquisa • @tulpsred" },
  "Карты, данные и социальная аналитика": { en: "Maps, Data & Social Analytics", pt: "Mapas, Dados e Análise Social" },
  "Интерактивные проекты на стыке дата-журналистики, пространственного анализа и критической социологии.": { en: "Interactive projects at the intersection of data journalism, spatial analysis, and critical sociology.", pt: "Projetos interativos na interseção entre jornalismo de dados, análise espacial e sociologia crítica." },
  "Исследование Бразилии →": { en: "Brazil Research →", pt: "Pesquisa sobre o Brasil →" },
  "Опубликованные проекты": { en: "Published Projects", pt: "Projetos Publicados" },
  "2026 • 17 карт и 5 графиков • RU / EN / PT": { en: "2026 • 17 Maps & 5 Charts • RU / EN / PT", pt: "2026 • 17 Mapas e 5 Gráficos • RU / EN / PT" },
  "Бразилия в цифрах: неравенство и преступность": { en: "Brazil in Numbers: Inequality & Crime", pt: "Brasil em Números: Desigualdade e Crime" },
  "Интерактивный атлас по 5 570 муниципалитетам и 27 штатам на основе официальной статистики SINESP VDE, IBGE и IPEA.": { en: "Interactive atlas across 5,570 municipalities and 27 states based on official SINESP VDE, IBGE, and IPEA statistics.", pt: "Atlas interativo dos 5.570 municípios e 27 estados baseado em estatísticas oficiais do SINESP VDE, IBGE e IPEA." },
  "1991–2026 • Автообновление • RU / EN / PT": { en: "1991–2026 • Auto-Updating • RU / EN / PT", pt: "1991–2026 • Atualização Automática • RU / EN / PT" },
  "Россияне в Бразилии: 1991 — сегодня": { en: "Russians in Brazil: 1991 — Present", pt: "Russos no Brasil: 1991 — Presente" },
  "Мониторинг современной российской эмиграции по реестрам Федеральной полиции (SisMigra) и UNHCR: динамика регистраций, города расселения (феномен Флорианополиса), основания ВНЖ и корреляции с экономикой штатов.": { en: "Monitoring modern Russian emigration via Federal Police (SisMigra) and UNHCR registries: residency trends, settlement cities (the Florianópolis phenomenon), legal grounds, and state economic correlations.", pt: "Monitoramento da emigração russa contemporânea pelos registros da Polícia Federal (SisMigra) e ACNUR: dinâmica de registros, cidades de destino (fenômeno Florianópolis), amparo legal e correlações econômicas." },
  "Открыть исследование →": { en: "Open research →", pt: "Abrir pesquisa →" },
  "Автор проекта:": { en: "Project author:", pt: "Autor do projeto:" },
  "Данные: открытые государственные реестры": { en: "Data: open government registries", pt: "Dados: registros governamentais abertos" }
};

function setPortfolioLang(lang) {
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;
  document.querySelectorAll('span, h1, h2, h3, p, a, div, button').forEach(el => {
    el.childNodes.forEach(node => {
      if (node.nodeType === 3 && node.textContent.trim()) {
        const t = node._ru || node.textContent.replace(/\s+/g, ' ').trim();
        if (!node._ru) node._ru = t;
        const tr = (lang === 'ru') ? t : (pDict[t]?.[lang] || t);
        node.textContent = node.textContent.replace(node.textContent.trim(), tr);
      }
    });
  });
  document.querySelectorAll('.p-lang').forEach(b => {
    const active = b.dataset.l === lang;
    b.style.fontWeight = active ? '600' : '400';
    b.style.color = active ? '#1F2421' : '#646B66';
    b.style.borderBottom = active ? '2px solid #2E7D5B' : 'none';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setPortfolioLang(localStorage.getItem('lang') || 'ru');
});
const fav = document.createElement('link');
fav.rel = 'icon';
const ns = ['http:/', 'www.w3.org', '2000', 'svg'].join('/');
fav.href = `data:image/svg+xml,<svg xmlns='${ns}' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='%231F2421'/><path d='M32 34c-9 0-15-7-15-16 0-4 2-7 5-9l5 6 5-8 5 8 5-6c3 2 5 5 5 9 0 9-6 16-15 16z' fill='%23E11D48'/><path d='M30 34h4v20h-4z' fill='%232E7D5B'/><path d='M32 46c-5-4-11-3-13 1 4 3 9 3 13-1zm0 0c5-4 11-3 13 1-4 3-9 3-13-1z' fill='%232E7D5B'/></svg>`;
document.head.appendChild(fav);
