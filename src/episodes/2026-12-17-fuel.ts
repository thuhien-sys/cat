import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-17-fuel.timing";

type Shot = { src: string; credit: string; focus?: string };

/** Photos in public/photos/fuel-2026-12-17/, all CC0, so the video shows no credit line. */
const P = (slug: string) => `photos/fuel-2026-12-17/${slug}.jpg`;
const M = {
  pump: { src: P("pump-nozzle"), credit: "" },
  motorbikes: { src: P("saigon-motorbikes"), credit: "" },
  refinery: { src: P("refinery-night"), credit: "" },
  tank: { src: P("oil-tank"), credit: "" },
  tanker: { src: P("tanker-deck"), credit: "" },
} satisfies Record<string, Shot>;

const shot = ({ src, focus }: Shot) => ({ src, focus });

/**
 * Ways to open the story. Recent episodes used flashcuts, truefalse, the handshake moment and
 * versus, so this one uses `counter`: the E5 price ticks down from last week's 17,928 dong
 * like a pump display and lands on today's price.
 */
export const fuelHookOptions = {
  counter: {
    style: "counter",
    // Hold the landed price for about 1.5 s, while the narrator reads it.
    seconds: 3.6,
    shots: [shot(M.pump), shot(M.motorbikes), shot(M.refinery), shot(M.pump)],
    kicker: "Xăng E5 từ 15h hôm nay",
    from: 17928,
    figure: { value: 17342, decimalMark: ",", suffix: "đ" },
    subtitle: "Giá xăng **giảm 586đ**/lít",
    english: "Fuel prices in Vietnam go down today",
    landAt: 2.1,
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * Vietnam's fuel price change of 3 p.m., 17 December 2026, while world oil rose.
 * Figures: ceiling retail prices set by the ministries of Industry and Trade and of Finance, before (17,928 E5 RON92, 18,733 E10 RON95-III,
 * 23,805 diesel 0.05S, set on December 10) and from 3 p.m. on December 17
 * (17,342, 18,044, 22,188); average world RON92 down 3.73% to $92.9 a barrel and RON95
 * down 4.48% to $96.1 between the two adjustments; 200 dong a liter set aside for diesel, no fund spending; Brent up 3.6% to $86.18 a barrel on December 16
 * after attacks on tankers in the Middle East and a fall in US crude stocks; E5 at 27,700 dong on
 * October 8 (our Oct 8 episode); November CPI −1.41% from October as petrol fell 21.5%;
 * special consumption tax on petrol at 0% from November 1, 2026 to March 31, 2027.
 */
export const fuel20261217: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Energy & prices",
  date: "December 17, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/fuel-2026-12-17-voice.wav",
  music: "audio/fuel-2026-12-17-music.wav",
  musicVolume: 0.1,
  tickers: [
    "From 3 p.m. December 17: E5 RON92 17,342 VND a liter, down 586",
    "E10 RON95-III: 18,044 VND a liter, down 689",
    "Diesel 0.05S: 22,188 VND a liter, down 1,617",
    "Price fund: 200 VND a liter set aside for diesel; no fund spending this time",
    "World petrol prices used for E5 and E10 fell 3.7% to 4.5% on average over the week",
    "Brent crude rose 3.6% to $86.18 a barrel on December 16",
    "Vietnam's consumer prices fell 1.41% in November as fuel got cheaper",
    "Special consumption tax on petrol: 0% until March 31, 2027",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: fuelHookOptions.counter,
      category: "ENERGY",
      location: "FUEL PRICES",
      headline: "Fuel gets cheaper from 3 p.m. today",
      visual: {
        type: "title",
        kicker: "E5 RON92 · FROM 3 P.M. TODAY",
        title: "17,342 VND",
        subtitle: "per liter · down 586 VND",
        direction: "down",
      },
      photos: [{ ...M.pump, mode: "backdrop", dim: 0.55, zoom: "out" }],
      english:
        "**Fuel** prices in Vietnam go down today. From 3 p.m., a **liter** of E5 **petrol** costs 17,342 dong.",
      vietnamese:
        "Giá **xăng dầu** trong nước giảm từ hôm nay. Từ 15h, mỗi **lít** **xăng** E5 có giá 17.342 đồng.",
      vocab: [
        { word: "Fuel", pos: "n", ipa: "/ˈfjuːəl/", meaning: "nhiên liệu, xăng dầu" },
        { word: "Liter", pos: "n", ipa: "/ˈliːtər/", meaning: "lít" },
        { word: "Petrol", pos: "n", ipa: "/ˈpetrəl/", meaning: "xăng" },
      ],
    },
    {
      type: "news",
      seconds: T.prices.seconds,
      voice: T.prices.voice,
      category: "ENERGY",
      location: "NEW PRICES",
      headline: "Petrol and diesel both go down",
      visual: {
        type: "board",
        kicker: "FROM 3 P.M.",
        title: "PUMP PRICES (VND/LITER)",
        rows: [
          { label: "E5 RON92", note: "Was 17,928", icon: "fuel", value: "17,342", change: "−586", direction: "down", at: T.prices.cues.s0 },
          { label: "E10 RON95-III", note: "Was 18,733", icon: "fuel", value: "18,044", change: "−689", direction: "down", at: T.prices.cues.s1 + 0.5 },
          { label: "Diesel 0.05S", note: "Was 23,805", icon: "fuel", value: "22,188", change: "−1,617", direction: "down", at: T.prices.cues.s2 + 0.5 },
        ],
      },
      photos: [
        { ...M.pump, until: T.prices.cues.s1, pan: 50 },
        { ...M.tank, mode: "backdrop", at: T.prices.cues.s1, dim: 0.8, zoom: "out" },
      ],
      english:
        "That's 586 dong **less** than last week. E10 petrol now **costs** 18,044 dong, down 689. And **diesel** is down 1,617 dong, to 22,188.",
      vietnamese:
        "Tức là **ít hơn** tuần trước 586 đồng. Xăng E10 hiện **có giá** 18.044 đồng, giảm 689 đồng. Còn **dầu diesel** giảm 1.617 đồng, xuống 22.188 đồng.",
      vocab: [
        { word: "Less", pos: "adv", ipa: "/les/", meaning: "ít hơn" },
        { word: "Cost", pos: "v", ipa: "/kɔːst/", meaning: "có giá" },
        { word: "Diesel", pos: "n", ipa: "/ˈdiːzəl/", meaning: "dầu diesel" },
      ],
    },
    {
      type: "news",
      seconds: T.world.seconds,
      voice: T.world.voice,
      category: "ENERGY",
      location: "WORLD OIL",
      headline: "World oil up, pump prices down",
      visual: {
        type: "versus",
        kicker: "WHY THE GAP?",
        left: { name: "World oil", note: "+3.6% yesterday · $86 a barrel", color: "#b3262e", icon: "trendingUp" },
        right: { name: "Pump prices", note: "Last week's average: down ~4%", color: "#1f8f5a", icon: "trendingDown" },
      },
      photos: [
        { ...M.tanker, until: T.world.cues.s2, pan: -50 },
        { ...M.refinery, mode: "backdrop", at: T.world.cues.s2, dim: 0.78, zoom: "out" },
      ],
      english:
        "But wait. World oil jumped 3.6% yesterday, to $86 a **barrel**, after attacks on oil **tankers** in the Middle East. So why are prices here going down? Vietnam sets fuel prices every Thursday, using the **average** world price of the past week. And over the past week, that average fell almost 4%.",
      vietnamese:
        "Nhưng khoan đã. Hôm qua giá dầu thế giới tăng 3,6%, lên 86 USD/**thùng**, sau các vụ tấn công **tàu chở dầu** ở Trung Đông. Vậy sao giá trong nước lại giảm? Việt Nam điều chỉnh giá xăng dầu mỗi thứ Năm, dựa trên giá thế giới **bình quân** của tuần trước, và mức bình quân này đã giảm gần 4%.",
      vocab: [
        { word: "Barrel", pos: "n", ipa: "/ˈbærəl/", meaning: "thùng (dầu)" },
        { word: "Tanker", pos: "n", ipa: "/ˈtæŋkər/", meaning: "tàu chở dầu" },
        { word: "Average", pos: "n", ipa: "/ˈævərɪdʒ/", meaning: "mức bình quân" },
      ],
    },
    {
      type: "news",
      seconds: T.you.seconds,
      voice: T.you.voice,
      category: "ENERGY",
      location: "YOUR WALLET",
      headline: "Much cheaper than in October",
      visual: {
        type: "board",
        kicker: "YOUR WALLET",
        title: "E5 AND PRICES",
        rows: [
          { label: "E5, early October", note: "October 8, 2026", icon: "fuel", value: "27,700", at: T.you.cues.s1 + 0.6 },
          { label: "E5, today", note: "VND per liter", icon: "fuel", value: "17,342", change: "−10,358", direction: "down", at: T.you.cues.s2 },
          { label: "Consumer prices, November", note: "Versus October", icon: "basket", value: "−1.41%", direction: "down", at: T.you.cues.s3 + 0.6 },
        ],
      },
      photos: [
        { ...M.motorbikes, until: T.you.cues.s1 + 0.6, pan: 40 },
        { ...M.motorbikes, mode: "backdrop", at: T.you.cues.s1 + 0.6, dim: 0.78, zoom: "out" },
      ],
      english:
        "What does it mean for you? In early October, E5 cost 27,700 dong a liter. Today it is more than 10,000 dong **cheaper**. Cheaper fuel also pulled **consumer prices** down 1.41% in November. But oil is rising again, so next week is hard to **predict**.",
      vietnamese:
        "Điều này có ý nghĩa gì với bạn? Đầu tháng 10, xăng E5 có giá 27.700 đồng/lít. Hôm nay đã **rẻ hơn** hơn 10.000 đồng. Xăng dầu rẻ cũng kéo **giá tiêu dùng** (CPI) tháng 11 giảm 1,41%. Nhưng dầu thế giới đang tăng trở lại, nên tuần sau rất khó **đoán**.",
      vocab: [
        { word: "Cheaper", pos: "adj", ipa: "/ˈtʃiːpər/", meaning: "rẻ hơn" },
        { word: "Consumer prices", pos: "n", ipa: "/kənˈsuːmər ˈpraɪsɪz/", meaning: "giá tiêu dùng" },
        { word: "Predict", pos: "v", ipa: "/prɪˈdɪkt/", meaning: "dự đoán" },
      ],
    },
    {
      type: "review",
      seconds: T.review.seconds,
      voice: T.review.voice,
      kicker: "QUICK REVIEW",
      title: "4 words from today's news",
      cards: [
        { word: "Fuel", pos: "n", ipa: "/ˈfjuːəl/", meaning: "nhiên liệu, xăng dầu", example: "**Fuel** prices in Vietnam go down today.", image: M.pump.src, at: T.review.cues.c1 - 0.35, flipAt: T.review.cues.f1 - 0.1 },
        { word: "Tanker", pos: "n", ipa: "/ˈtæŋkər/", meaning: "tàu chở dầu", example: "There were attacks on oil **tankers**.", image: M.tanker.src, at: T.review.cues.c2 - 0.35, flipAt: T.review.cues.f2 - 0.1 },
        { word: "Average", pos: "n", ipa: "/ˈævərɪdʒ/", meaning: "mức bình quân", example: "Prices follow the **average** of the past week.", image: M.refinery.src, at: T.review.cues.c3 - 0.35, flipAt: T.review.cues.f3 - 0.1 },
        { word: "Predict", pos: "v", ipa: "/prɪˈdɪkt/", meaning: "dự đoán", example: "Next week is hard to **predict**.", image: M.motorbikes.src, at: T.review.cues.c4 - 0.35, flipAt: T.review.cues.f4 - 0.1 },
      ],
      cta: { text: "Lưu video để ôn lại", at: T.review.cues.cta },
    },
    {
      type: "card",
      seconds: T.card.seconds,
      voice: T.card.voice,
      category: "ENERGY",
      location: "YOUR VIEW",
      headline: "Up or down next week?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "UP OR DOWN?", subtitle: "Tell us in the comments" },
      art: { icon: "fuel", satellites: ["trendingUp", "trendingDown", "question"] },
      photos: [{ ...M.pump, mode: "backdrop", dim: 0.62, zoom: "out" }],
      lines: [{ text: "Next Thursday, will fuel go **up** or **down**?", size: "md", at: T.card.cues.question }],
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
