import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-24-credit.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * Saigon (photos/ai-2026-12-13/hcmc-saigon.jpg) and the motorbikes
 * (photos/fuel-2026-12-17/saigon-motorbikes.jpg) are CC0; the factory, garment and Tết photos are
 * the channel's own (photos/wages-2026-12-15). None of those shows a credit line. The State Bank
 * building (photos/gdp-2026-12-14/sbv-hq.jpg) is CC BY-SA 4.0, so it carries a small credit.
 */
const M = {
  saigon: { src: "photos/ai-2026-12-13/hcmc-saigon.jpg", credit: "" },
  motorbikes: { src: "photos/fuel-2026-12-17/saigon-motorbikes.jpg", credit: "" },
  sbv: { src: "photos/gdp-2026-12-14/sbv-hq.jpg", credit: "Photo: The Hanoian / CC BY-SA 4.0 / Wikimedia Commons" },
  factory: { src: "photos/wages-2026-12-15/factory-gate.jpg", credit: "" },
  garment: { src: "photos/wages-2026-12-15/garment-workers.jpg", credit: "" },
  liXi: { src: "photos/wages-2026-12-15/li-xi.jpg", credit: "" },
  flowers: { src: "photos/wages-2026-12-15/chrysanthemum-farm.jpg", credit: "" },
} satisfies Record<string, Shot>;

/**
 * Big type from the first frame (see "Bài học 23/12" in docs/FORMAT.md): the whole headline,
 * figure included, is readable at once over a full photo. Then the figure is written out in full
 * and its fifteen zeros pop in one by one, a badge counts them as the voice says "fifteen zeros",
 * and a question about next year takes over from the English line.
 */
export const creditHookOptions = {
  zeros: {
    style: "zeros",
    seconds: T.intro.cues.s3 + 0.1,
    shots: [{ src: M.saigon.src, focus: "50% 45%" }],
    kicker: "NĂM 2026",
    headline: "Ngân hàng\ncho vay thêm\n**2,9 triệu tỷ**",
    english: [{ text: "2.9 quadrillion dong in new loans", at: -0.3 }],
    question: { text: "2027 **vay có dễ?**", at: T.intro.cues.s2 },
    zeros: {
      rows: ["2.900.", "000.000.", "000.000"],
      unit: "ĐỒNG",
      at: 0.6,
      badge: { text: "15 SỐ 0!", at: T.intro.cues.fifteen },
    },
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * Credit in 2026, for 24 December 2026. At its press conference on 23 December the State Bank of
 * Vietnam said outstanding credit reached about 21.49 quadrillion đồng (21,49 triệu tỷ) by
 * 21 December, up 15.5% from the end of 2025 and above the 15% guidance: about 2.9 quadrillion
 * đồng more. Deposits grew 15.62%. Policy rates were held all year. For 2027 it aims for about
 * 15% credit growth, will hand out lending quotas at the start of the year, and may give smaller
 * quotas to banks that do not follow its guidance on interest rates.
 */
export const credit20261224: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "State Bank of Vietnam",
  date: "December 24, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/credit-2026-12-24-voice.wav",
  music: "audio/credit-2026-12-24-music.wav",
  musicVolume: 0.1,
  tickers: [
    "Bank loans up 15.5% in 2026, above the 15% target",
    "2.9 quadrillion dong is about 110 billion US dollars",
    "Deposits up 15.62%; policy rates held all year",
    "2027 credit growth target: about 15%",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: creditHookOptions.zeros,
      category: "BANKING",
      location: "CREDIT 2026",
      headline: "Bank loans up 15.5%, above target",
      visual: {
        type: "title",
        kicker: "CREDIT GROWTH 2026",
        title: "LOANS +15.5%",
        subtitle: "Above the 15% target",
        direction: "up",
      },
      photos: [{ ...M.saigon, mode: "backdrop", dim: 0.6, zoom: "out" }],
      english:
        "This year, Vietnam's banks **lent** an extra 2.9 quadrillion dong. By December 21, total loans hit 21.49 quadrillion dong: **credit growth** of 15.5%, above the 15% **target**.",
      vietnamese:
        "Năm nay, các ngân hàng Việt Nam **cho vay** thêm 2,9 triệu tỷ đồng. Đến 21/12, tổng dư nợ đạt 21,49 triệu tỷ đồng: **tăng trưởng tín dụng** 15,5%, vượt **mục tiêu** 15%.",
      vocab: [
        { word: "Lend (lent)", pos: "v", ipa: "/lend/", meaning: "cho vay" },
        { word: "Credit growth", pos: "n", ipa: "/ˈkredɪt ɡroʊθ/", meaning: "tăng trưởng tín dụng" },
        { word: "Target", pos: "n", ipa: "/ˈtɑːrɡɪt/", meaning: "mục tiêu" },
      ],
    },
    {
      type: "news",
      seconds: T.what.seconds,
      voice: T.what.voice,
      category: "BANKING",
      location: "2026 IN NUMBERS",
      headline: "Deposits up too; policy rates held",
      visual: {
        type: "board",
        kicker: "BANKING 2026",
        title: "THE YEAR IN NUMBERS",
        rows: [
          { label: "Loans", icon: "handCoins", value: "+15.5%", direction: "up", note: "21.49 quadrillion dong", at: T.what.cues.s0 + 0.3 },
          { label: "Deposits", icon: "piggyBank", value: "+15.62%", direction: "up", note: "Money people keep in banks", at: T.what.cues.s1 + 0.3 },
          { label: "Policy rates", icon: "landmark", value: "Held", note: "All year", at: T.what.cues.s2 + 0.8 },
        ],
      },
      photos: [
        { ...M.motorbikes, until: T.what.cues.s1 + 0.3, pan: 40 },
        { ...M.sbv, mode: "backdrop", at: T.what.cues.s1 + 0.3, dim: 0.78, zoom: "out" },
      ],
      english:
        "And it wasn't just loans: **deposits** grew 15.6%. Meanwhile, the central bank **held** its **policy rates** all year. Policy rates guide the interest that banks pay and charge.",
      vietnamese:
        "Không chỉ cho vay: **tiền gửi** cũng tăng 15,6%. Trong khi đó, Ngân hàng Nhà nước **giữ nguyên** **lãi suất điều hành** cả năm. Lãi suất điều hành định hướng lãi suất ngân hàng trả cho người gửi và thu của người vay.",
      vocab: [
        { word: "Deposit", pos: "n", ipa: "/dɪˈpɑːzɪt/", meaning: "tiền gửi" },
        { word: "Hold (held)", pos: "v", ipa: "/hoʊld/", meaning: "giữ nguyên" },
        { word: "Policy rate", pos: "n", ipa: "/ˈpɑːləsi reɪt/", meaning: "lãi suất điều hành" },
      ],
    },
    {
      type: "news",
      seconds: T.next.seconds,
      voice: T.next.voice,
      category: "BANKING",
      location: "2027 PLAN",
      headline: "Target for 2027: about 15% again",
      visual: {
        type: "checklist",
        kicker: "2027 PLAN",
        title: "WHAT'S NEXT",
        items: [
          { label: "Credit growth: about 15%", at: T.next.cues.s1 + 0.5 },
          { label: "Lending quotas set early in the year", at: T.next.cues.s2 + 0.5 },
          { label: "Ignore rate guidance: smaller quota", at: T.next.cues.s3 + 0.8 },
        ],
      },
      photos: [
        { ...M.factory, until: T.next.cues.s1 + 0.3, pan: -40 },
        { ...M.garment, mode: "backdrop", at: T.next.cues.s1 + 0.3, dim: 0.78, zoom: "out" },
      ],
      english:
        "What about 2027? The central bank **aims** for about 15% credit growth again. Each bank gets its lending **quota** early in the year, and banks that ignore its **guidance** on interest rates may get a smaller one.",
      vietnamese:
        "Còn năm 2027? Ngân hàng Nhà nước **đặt mục tiêu** tín dụng tăng khoảng 15%. Mỗi ngân hàng được giao **hạn mức** cho vay ngay từ đầu năm; ngân hàng không theo **chỉ đạo** về lãi suất có thể bị giao hạn mức thấp hơn.",
      vocab: [
        { word: "Aim", pos: "v", ipa: "/eɪm/", meaning: "đặt mục tiêu" },
        { word: "Quota", pos: "n", ipa: "/ˈkwoʊtə/", meaning: "hạn mức, chỉ tiêu" },
        { word: "Guidance", pos: "n", ipa: "/ˈɡaɪdns/", meaning: "chỉ đạo, hướng dẫn" },
      ],
    },
    {
      type: "review",
      seconds: T.review.seconds,
      voice: T.review.voice,
      kicker: "QUICK REVIEW",
      title: "4 words from today's news",
      cards: [
        {
          word: "Credit growth",
          pos: "n",
          ipa: "/ˈkredɪt ɡroʊθ/",
          meaning: "tăng trưởng tín dụng",
          example: "**Credit growth** hit 15.5%.",
          image: M.saigon.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Deposit",
          pos: "n",
          ipa: "/dɪˈpɑːzɪt/",
          meaning: "tiền gửi",
          example: "**Deposits** grew this year too.",
          image: M.liXi.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Policy rate",
          pos: "n",
          ipa: "/ˈpɑːləsi reɪt/",
          meaning: "lãi suất điều hành",
          example: "The central bank held its **policy rate**.",
          image: M.motorbikes.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Quota",
          pos: "n",
          ipa: "/ˈkwoʊtə/",
          meaning: "hạn mức, chỉ tiêu",
          example: "Each bank gets a lending **quota**.",
          image: M.factory.src,
          at: T.review.cues.c4 - 0.35,
          flipAt: T.review.cues.f4 - 0.1,
        },
      ],
      cta: { text: "Lưu video để ôn lại", at: T.review.cues.cta },
    },
    {
      type: "card",
      seconds: T.card.seconds,
      voice: T.card.voice,
      category: "BANKING",
      location: "YOUR VIEW",
      headline: "Will you take out a loan in 2027?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "A LOAN IN 2027?", subtitle: "Tell us in the comments" },
      art: { icon: "handCoins", satellites: ["house", "car", "percent"] },
      photos: [{ ...M.flowers, mode: "backdrop", dim: 0.62, zoom: "out" }],
      lines: [
        { text: "Will you take out a **loan** in 2027?", size: "md", at: T.card.cues.question },
        { text: "Tell us in the **comments**.", size: "md", at: T.card.cues.options },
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
