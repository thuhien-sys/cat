import { Episode } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-14-vietnam-growth.timing";

// Freely licensed photos from Wikimedia Commons; credits are shown on screen and listed in
// public/photos/gdp-2026-12-14/CREDITS.md (and public/photos/ai-2026-12-13/CREDITS.md for the
// two Ho Chi Minh City photos reused from that episode).
const P = (slug: string) => `photos/gdp-2026-12-14/${slug}.jpg`;
const HCMC = "photos/ai-2026-12-13/hcmc-saigon.jpg";
const SAIGON_BLUE = "photos/ai-2026-12-13/saigon-blue-hour.jpg";
const CREDIT = {
  hcmc: "Photo: lumoplank / CC0 / Wikimedia Commons",
  saigonBlue: "Photo: Radek Kucharski / CC BY 2.0 / Wikimedia Commons",
  worldBank: "Photo: Shiny Things / CC BY 2.0 / Wikimedia Commons",
  adb: "Photo: Eugene Alvin Villar / CC BY-SA 4.0 / Wikimedia Commons",
  port: "Photo: Nathan.cima / CC BY-SA 4.0 / Wikimedia Commons",
  bridge: "Photo: Bùi Lê Việt Cường / CC BY-SA 4.0 / Wikimedia Commons",
  factory: "Photo: namisito / CC BY-SA 4.0 / Wikimedia Commons",
  sbv: "Photo: The Hanoian / CC BY-SA 4.0 / Wikimedia Commons",
};

/**
 * Vietnam's growth outlook after the World Bank and ADB forecasts of 9 December 2026. The
 * episode opens straight on the headline figure (no channel ident), with a three-second photo
 * montage around it to hook viewers; the ident closes the episode.
 */
export const vietnamGrowth20261214: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Vietnam economy",
  date: "December 14, 2026",
  // Narration in a stock Kokoro voice (af_heart), sped up 1.1x. The timing module is generated
  // with it by scripts/tts/build_narration.py, so scenes and cues follow the voice.
  audio: "audio/gdp-2026-12-14-voice.wav",
  music: "audio/gdp-2026-12-14-music.wav",
  musicVolume: 0.1,
  tickers: [
    "World Bank: Vietnam's GDP to grow 9.2% in 2026, the fastest in three decades",
    "ADB raises its 2026 forecast for Vietnam to 9%, the highest in ASEAN",
    "Disbursed FDI: $26.8 billion in 11 months, a five-year high",
    "World Bank sees growth easing to 8.6% in 2027",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.hook.seconds,
      voice: T.hook.voice,
      opener: "none",
      category: "VIETNAM ECONOMY",
      location: "GDP 2026",
      headline: "Fastest growth in three decades",
      visual: {
        type: "title",
        kicker: "VIETNAM GDP 2026",
        title: "9.2%",
        subtitle: "Fastest growth in 30 years",
        direction: "up",
      },
      photos: [{ src: HCMC, mode: "backdrop", credit: CREDIT.hcmc, dim: 0.42, pan: 70 }],
      // The hook: the figure in the middle, the story's photos snapping in around it.
      montage: {
        seconds: 3.3,
        kicker: "VIETNAM GDP 2026",
        title: "9.2%",
        subtitle: "Fastest growth in 30 years",
        direction: "up",
        background: HCMC,
        photos: [
          { src: P("haiphong-container-ship"), label: "EXPORTS", focus: "75% 55%" },
          { src: P("nui-do-bridge"), label: "INFRASTRUCTURE", focus: "50% 55%" },
          { src: P("mercedes-vietnam-factory"), label: "FDI", focus: "50% 75%" },
          { src: P("world-bank-hq"), label: "WORLD BANK", focus: "50% 40%" },
          { src: P("adb-hq"), label: "ADB", focus: "50% 60%" },
          { src: SAIGON_BLUE, label: "VIETNAM", focus: "50% 50%" },
        ],
        credit:
          "Photos: Nathan.cima, Bùi Lê Việt Cường, namisito, Eugene Alvin Villar (CC BY-SA 4.0); Shiny Things, Radek Kucharski (CC BY 2.0); lumoplank (CC0) / Wikimedia Commons",
      },
      english:
        "**9.2 percent.** That is how fast Vietnam's economy could **grow** this year: the fastest **pace** in three **decades**, according to the World Bank.",
      vietnamese:
        "**9,2%.** Đó là tốc độ nền kinh tế Việt Nam có thể **tăng trưởng** trong năm nay, **nhịp độ** nhanh nhất trong ba **thập kỷ**, theo Ngân hàng Thế giới.",
      vocab: [
        { word: "Grow", pos: "v", ipa: "/ɡroʊ/", meaning: "tăng trưởng" },
        { word: "Pace", pos: "n", ipa: "/peɪs/", meaning: "tốc độ, nhịp độ" },
        { word: "Decade", pos: "n", ipa: "/ˈdekeɪd/", meaning: "thập kỷ" },
      ],
    },
    {
      type: "news",
      seconds: T.forecasts.seconds,
      voice: T.forecasts.voice,
      category: "VIETNAM ECONOMY",
      location: "FORECASTS",
      headline: "World Bank and ADB raise their forecasts",
      visual: {
        type: "stats",
        stats: [
          { label: "World Bank", value: 9.2, decimals: 1, suffix: "%", change: "from 7.4%", direction: "up", note: "2026 forecast · Dec 9" },
          {
            label: "Asian Development Bank",
            value: 9,
            decimals: 1,
            suffix: "%",
            change: "from 7.8%",
            direction: "up",
            note: "Highest in ASEAN",
            at: T.forecasts.cues.adb,
          },
        ],
      },
      photos: [
        { src: P("world-bank-hq"), mode: "backdrop", credit: CREDIT.worldBank, dim: 0.66, pan: 50 },
        { src: P("adb-hq"), mode: "backdrop", at: T.forecasts.cues.adb, credit: CREDIT.adb, dim: 0.66, pan: -50 },
      ],
      english:
        "On December 9, the World Bank **raised** its **forecast** from 7.4 to 9.2 percent. The Asian Development Bank also lifted its forecast, from 7.8 to 9 percent, the highest in Southeast Asia.",
      vietnamese:
        "Ngày 9/12, Ngân hàng Thế giới **nâng** **dự báo** từ 7,4% lên 9,2%. Ngân hàng Phát triển châu Á (ADB) cũng nâng dự báo từ 7,8% lên 9%, cao nhất Đông Nam Á.",
      vocab: [
        { word: "Forecast", pos: "n", ipa: "/ˈfɔːrkæst/", meaning: "dự báo" },
        { word: "Raise", pos: "v", ipa: "/reɪz/", meaning: "nâng, tăng" },
      ],
    },
    {
      type: "news",
      seconds: T.drivers.seconds,
      voice: T.drivers.voice,
      category: "VIETNAM ECONOMY",
      location: "GROWTH ENGINES",
      headline: "Exports and public investment lead the way",
      visual: { type: "title", kicker: "WHAT'S DRIVING IT?", title: "TWO ENGINES", subtitle: "Exports + public investment" },
      photos: [
        {
          src: P("haiphong-container-ship"),
          at: T.drivers.cues.exports,
          until: T.drivers.cues.invest,
          kicker: "EXPORTS",
          caption: "Hai Phong container terminal",
          credit: CREDIT.port,
          focus: "70% 50%",
          pan: -60,
        },
        {
          src: P("nui-do-bridge"),
          kicker: "PUBLIC INVESTMENT",
          caption: "A new bridge under construction",
          credit: CREDIT.bridge,
          focus: "50% 40%",
          pan: 50,
        },
      ],
      english:
        "What is driving this growth? Strong **exports**, especially electronics, and heavy **public investment** in roads, bridges and airports.",
      vietnamese:
        "Điều gì đang thúc đẩy đà tăng trưởng này? **Xuất khẩu** mạnh, đặc biệt là hàng điện tử, cùng với **đầu tư công** lớn vào đường sá, cầu và sân bay.",
      vocab: [
        { word: "Export", pos: "n", ipa: "/ˈekspɔːrt/", meaning: "xuất khẩu" },
        { word: "Public investment", pos: "n", ipa: "/ˈpʌblɪk ɪnˈvestmənt/", meaning: "đầu tư công" },
      ],
    },
    {
      type: "news",
      seconds: T.fdi.seconds,
      voice: T.fdi.voice,
      category: "VIETNAM ECONOMY",
      location: "FDI",
      headline: "Foreign investment hits a five-year high",
      visual: {
        type: "stats",
        stats: [
          {
            label: "Disbursed FDI, Jan–Nov 2026",
            prefix: "$",
            value: 26.8,
            decimals: 1,
            suffix: " bn",
            change: "+13.6%",
            direction: "up",
            note: "Highest in five years",
            at: T.fdi.cues.stat,
          },
        ],
      },
      photos: [
        {
          src: P("mercedes-vietnam-factory"),
          until: T.fdi.cues.stat,
          kicker: "FOREIGN INVESTMENT",
          caption: "Mercedes-Benz Vietnam factory",
          credit: CREDIT.factory,
          focus: "50% 80%",
          pan: 50,
        },
        { src: P("mercedes-vietnam-factory"), mode: "backdrop", at: T.fdi.cues.stat, credit: CREDIT.factory, focus: "50% 80%", dim: 0.72 },
      ],
      english:
        "Foreign investors are also **pouring in** money. **Disbursed** foreign direct investment reached 26.8 billion dollars in the first eleven months, up 13.6 percent, the highest in five years.",
      vietnamese:
        "Các nhà đầu tư nước ngoài cũng đang **rót vốn** mạnh. Vốn đầu tư trực tiếp nước ngoài **giải ngân** trong 11 tháng đạt 26,8 tỷ USD, tăng 13,6%, cao nhất trong 5 năm.",
      vocab: [
        { word: "Pour in", pos: "phr v", ipa: "/pɔːr ɪn/", meaning: "đổ vào, rót (vốn) vào" },
        { word: "Disbursed", pos: "adj", ipa: "/dɪsˈbɜːrst/", meaning: "đã giải ngân" },
      ],
    },
    {
      type: "news",
      seconds: T.risks.seconds,
      voice: T.risks.voice,
      category: "VIETNAM ECONOMY",
      location: "WARNING SIGNS",
      headline: "Growth leans on imports and credit",
      visual: {
        type: "chain",
        kicker: "THE RISKS",
        title: "BEHIND FAST GROWTH",
        items: [
          { label: "Reliance on imports and credit", direction: "up", at: T.risks.cues.rely },
          { label: "Inflation pressure", direction: "up", at: T.risks.cues.prices },
          { label: "Trade balance", direction: "down", at: T.risks.cues.trade },
          { label: "Bank liquidity", direction: "down", at: T.risks.cues.banks },
        ],
      },
      photos: [{ src: P("sbv-hq"), mode: "backdrop", credit: CREDIT.sbv, dim: 0.72, pan: 40 }],
      english:
        "But there are **warning signs**. The World Bank says growth **relies** more and more on imports and **credit**. That can push up prices, weaken the trade balance and put pressure on banks.",
      vietnamese:
        "Nhưng vẫn có những **tín hiệu cảnh báo**. Ngân hàng Thế giới cho rằng tăng trưởng ngày càng **phụ thuộc** vào nhập khẩu và **tín dụng**. Điều đó có thể đẩy giá cả lên, làm yếu cán cân thương mại và gây áp lực lên các ngân hàng.",
      vocab: [
        { word: "Rely on", pos: "phr v", ipa: "/rɪˈlaɪ ɑːn/", meaning: "phụ thuộc vào" },
        { word: "Credit", pos: "n", ipa: "/ˈkredɪt/", meaning: "tín dụng" },
      ],
    },
    {
      type: "news",
      seconds: T.next.seconds,
      voice: T.next.voice,
      category: "VIETNAM ECONOMY",
      location: "WHAT'S NEXT",
      headline: "Growth seen easing to 8.6% in 2027",
      visual: {
        type: "stats",
        stats: [
          { label: "World Bank forecast, 2027", value: 8.6, decimals: 1, suffix: "%", change: "from 9.2% in 2026", direction: "down", note: "Advice: lift productivity" },
        ],
      },
      photos: [{ src: SAIGON_BLUE, mode: "backdrop", credit: CREDIT.saigonBlue, dim: 0.62, pan: -50 }],
      english:
        "Next year, the World Bank expects growth to **slow** to 8.6 percent. Its advice: rely less on borrowing and building, and more on **productivity** and domestic growth engines.",
      vietnamese:
        "Năm tới, Ngân hàng Thế giới dự báo tăng trưởng sẽ **chậm lại** còn 8,6%. Lời khuyên của họ: bớt dựa vào vay vốn và xây dựng, tập trung hơn vào **năng suất** và các động lực tăng trưởng trong nước.",
      vocab: [
        { word: "Slow", pos: "v", ipa: "/sloʊ/", meaning: "chậm lại" },
        { word: "Productivity", pos: "n", ipa: "/ˌproʊdʌkˈtɪvəti/", meaning: "năng suất" },
      ],
    },
    {
      type: "card",
      seconds: T.card.seconds,
      voice: T.card.voice,
      category: "VIETNAM ECONOMY",
      location: "YOUR VIEW",
      headline: "Can Vietnam keep growing this fast?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "9% AGAIN?", subtitle: "Tell us in the comments" },
      art: { icon: "question", satellites: ["users", "trendingUp", "bell"] },
      photos: [{ src: HCMC, mode: "backdrop", credit: CREDIT.hcmc, dim: 0.62, zoom: "out" }],
      lines: [{ text: "Can **Vietnam** keep growing this fast?", size: "md", at: T.card.cues.question }],
      keywordsTitle: "Today's words",
      keywords: [
        { word: "Forecast", meaning: "dự báo", at: T.card.cues.words },
        { word: "Export", meaning: "xuất khẩu", at: T.card.cues.words + 0.3 },
        { word: "Public investment", meaning: "đầu tư công", at: T.card.cues.words + 0.6 },
        { word: "Disbursed", meaning: "đã giải ngân", at: T.card.cues.words + 0.9 },
        { word: "Credit", meaning: "tín dụng", at: T.card.cues.words + 1.2 },
        { word: "Productivity", meaning: "năng suất", at: T.card.cues.words + 1.5 },
      ],
    },
    {
      type: "brand",
      seconds: T.close.seconds,
      voice: T.close.voice,
      kicker: "THANK YOU FOR WATCHING",
      sloganAt: T.close.cues.slogan,
    },
  ],
};
