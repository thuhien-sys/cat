import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-18-dollar.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * The dollar, Ho Chi Minh City and port photos are CC0 or public domain, reused from earlier
 * episodes; the Bank of Japan plaque is CC0 (see photos/dollar-2026-12-18/CREDITS.md). None of
 * them shows a credit line. The State Bank headquarters is CC BY-SA 4.0 and keeps its small
 * credit line, as on Dec 14 and Dec 17.
 */
const M = {
  dollars: { src: "photos/fed-2026-12-16/dollars.jpg", credit: "", focus: "50% 45%" },
  dollarPile: { src: "photos/fed-2026-12-16/dollar-pile.jpg", credit: "" },
  boj: { src: "photos/dollar-2026-12-18/boj-plaque.jpg", credit: "" },
  hcmc: { src: "photos/ai-2026-12-13/hcmc-saigon.jpg", credit: "" },
  containers: { src: "photos/trade-2026-12-16/containers.jpg", credit: "" },
  portAerial: { src: "photos/trade-2026-12-16/port-aerial.jpg", credit: "" },
  sbv: { src: "photos/gdp-2026-12-14/sbv-hq.jpg", credit: "Photo: The Hanoian / CC BY-SA 4.0 / Wikimedia Commons" },
} satisfies Record<string, Shot>;

const shot = ({ src, focus }: Shot) => ({ src, focus });

/**
 * Ways to open the story. The last five hooks were flashcuts (Dec 15), truefalse and moment
 * (Dec 16), versus and counter (Dec 17), so this one uses `question`: the puzzle is typed out
 * over quick cuts with its answer hidden, and "VẪN TĂNG" flips open as the narrator says
 * "rising".
 */
export const dollarHookOptions = {
  question: {
    style: "question",
    // Held into the next sentence so the answer stays up for over a second.
    seconds: T.intro.cues.s2 + 0.6,
    shots: [shot(M.dollars), shot(M.boj), shot(M.hcmc), shot(M.dollarPile)],
    question: "Đô la thế giới giảm, sao ở Việt Nam [[vẫn tăng?]]",
    english: "The dollar is falling worldwide. Why is it rising in Vietnam?",
    revealAt: T.intro.cues.rise - 0.25,
  },
  counter: {
    style: "counter",
    seconds: 3.2,
    shots: [shot(M.dollarPile), shot(M.hcmc), shot(M.dollars)],
    kicker: "1 đô la ở ngân hàng",
    figure: { value: 26300, suffix: "đ", decimalMark: "," },
    subtitle: "Đô la thế giới giảm, **trong nước vẫn tăng**",
    english: "The dollar falls worldwide, but rises in Vietnam",
    landAt: 1.9,
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * The world dollar weakens while the dollar at Vietnam's banks keeps rising, 18 December 2026.
 * Figures, morning of December 18: Vietcombank 25,880 (cash) / 25,910 (transfer) buying and
 * 26,290 selling, up 20 dong from the morning before (25,860 / 25,890 / 26,270); Techcombank
 * sells at 26,300; the State Bank's central rate is 25,725, up 8 from 25,717 on December 17, so
 * the ±5% band runs from 24,439 to 27,011. The ECB raised its deposit rate to 2.75% on
 * December 17, its third hike of 2026; the Bank of Japan raised its policy rate from 1.25% to
 * 1.5%, a 31-year high, on December 18. The US dollar index slipped back to about 106 after a
 * 21-month high. Reasons for the pressure (the gap between Vietnam's falling rates and rising
 * US and European rates; year-end demand for dollars for imports and foreign-debt payments) as
 * given by TS Nguyễn Trí Hiếu and TPS. MBS's latest forecast for the end of 2026 is
 * 26,400–26,600 dong per dollar.
 */
export const dollar20261218: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Money & markets",
  date: "December 18, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/dollar-2026-12-18-voice.wav",
  music: "audio/dollar-2026-12-18-music.wav",
  musicVolume: 0.1,
  tickers: [
    "Vietcombank: 25,880 buying · 26,290 selling this morning",
    "Techcombank sells the dollar at 26,300 dong",
    "State Bank central rate: 25,725 dong, up 8",
    "The ECB raised its rate to 2.75% on December 17, its third hike this year",
    "The Bank of Japan raised its rate to 1.5% today, a 31-year high",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: dollarHookOptions.question,
      category: "MONEY",
      location: "US DOLLAR",
      headline: "The dollar keeps rising at Vietnam's banks",
      visual: {
        type: "title",
        kicker: "1 US DOLLAR AT VIETNAM'S BANKS",
        title: "26,300 DONG",
        subtitle: "Vietcombank 26,290 · Techcombank 26,300",
        direction: "up",
      },
      photos: [{ ...M.dollars, mode: "backdrop", dim: 0.6, zoom: "out" }],
      english:
        "The US dollar is **weakening** around the world. But at Vietnam's banks, it keeps **rising**. Today, Vietcombank's **selling price** is 26,290 dong per dollar. At Techcombank, it's 26,300.",
      vietnamese:
        "Đồng đô la Mỹ đang **suy yếu** trên thế giới. Nhưng tại các ngân hàng Việt Nam, đô la vẫn **tăng**. Hôm nay, **giá bán ra** ở Vietcombank là 26.290 đồng/USD, còn Techcombank là 26.300 đồng.",
      vocab: [
        { word: "Weaken", pos: "v", ipa: "/ˈwiːkən/", meaning: "suy yếu" },
        { word: "Rise", pos: "v", ipa: "/raɪz/", meaning: "tăng lên" },
        { word: "Selling price", pos: "n", ipa: "/ˈselɪŋ praɪs/", meaning: "giá bán ra" },
      ],
    },
    {
      type: "news",
      seconds: T.world.seconds,
      voice: T.world.voice,
      category: "MONEY",
      location: "WORLD RATES",
      headline: "Europe and Japan raise rates",
      visual: {
        type: "board",
        kicker: "THIS WEEK",
        title: "THE DOLLAR SLIPS",
        rows: [
          {
            label: "European Central Bank",
            note: "Third hike this year · Dec 17",
            icon: "landmark",
            value: "2.75%",
            change: "+0.25",
            direction: "up",
            at: T.world.cues.s1 + 0.8,
          },
          {
            label: "Bank of Japan",
            note: "Highest in 31 years · today",
            icon: "landmark",
            value: "1.50%",
            change: "+0.25",
            direction: "up",
            at: T.world.cues.s2 + 0.7,
          },
          {
            label: "US dollar index",
            note: "Down from a 21-month high",
            icon: "trendingDown",
            value: "~106",
            direction: "down",
            at: T.world.cues.s3 + 1.6,
          },
        ],
      },
      photos: [
        { ...M.dollarPile, until: T.world.cues.s1, pan: 50 },
        { ...M.dollarPile, mode: "backdrop", at: T.world.cues.s1, until: T.world.cues.s2, dim: 0.8 },
        { ...M.boj, mode: "backdrop", at: T.world.cues.s2, dim: 0.78, pan: -40 },
      ],
      english:
        "Why is the dollar weaker? Yesterday, Europe's central bank raised its rate to 2.75%, its third **hike** this year. This morning, Japan raised its rate to 1.5%, the highest in 31 years. Higher rates make the euro and the yen **stronger**, so the dollar slips against other **currencies**.",
      vietnamese:
        "Vì sao đô la yếu đi? Hôm qua, ngân hàng trung ương châu Âu nâng lãi suất lên 2,75%, **lần tăng** thứ ba trong năm. Sáng nay, Nhật Bản nâng lãi suất lên 1,5%, cao nhất 31 năm. Lãi suất cao hơn khiến đồng euro và đồng yên **mạnh lên**, nên đô la giảm so với các **đồng tiền** khác.",
      vocab: [
        { word: "Hike", pos: "n", ipa: "/haɪk/", meaning: "đợt tăng (lãi suất, giá)" },
        { word: "Stronger", pos: "adj", ipa: "/ˈstrɔːŋɡər/", meaning: "mạnh hơn" },
        { word: "Currency", pos: "n", ipa: "/ˈkɜːrənsi/", meaning: "đồng tiền, tiền tệ" },
      ],
    },
    {
      type: "news",
      seconds: T.why.seconds,
      voice: T.why.voice,
      category: "MONEY",
      location: "WHY HERE?",
      headline: "Two reasons the dollar is rising in Vietnam",
      visual: {
        type: "chain",
        kicker: "WHY THE DONG IS UNDER PRESSURE",
        title: "TWO REASONS",
        items: [
          { label: "Vietnam's interest rates", direction: "down", at: T.why.cues.cut },
          { label: "Gap with the US and Europe", direction: "up", at: T.why.cues.gap },
          { label: "Year-end demand for dollars", direction: "up", at: T.why.cues.s3 + 1.2 },
          { label: "The dollar in Vietnam", direction: "up", at: T.why.cues.demand },
        ],
      },
      photos: [
        { ...M.hcmc, until: T.why.cues.cut - 0.3, pan: 40 },
        { ...M.hcmc, mode: "backdrop", at: T.why.cues.cut - 0.3, until: T.why.cues.s3, dim: 0.78 },
        { ...M.containers, mode: "backdrop", at: T.why.cues.s3, dim: 0.76, pan: -40 },
      ],
      english:
        "So why is it rising here? Experts point to two reasons. Vietnam is cutting interest rates while America and Europe raise theirs, and that **gap** puts pressure on the dong. And at the end of the year, businesses need more dollars to pay for **imports** and foreign debts, so **demand** goes up.",
      vietnamese:
        "Vậy vì sao ở Việt Nam đô la vẫn tăng? Giới chuyên gia chỉ ra hai lý do. Việt Nam đang giảm lãi suất trong khi Mỹ và châu Âu tăng, và **khoảng cách** đó tạo áp lực lên tiền đồng. Cuối năm, doanh nghiệp cũng cần nhiều đô la hơn để trả tiền **hàng nhập khẩu** và nợ nước ngoài, nên **nhu cầu** tăng lên.",
      vocab: [
        { word: "Gap", pos: "n", ipa: "/ɡæp/", meaning: "khoảng cách, chênh lệch" },
        { word: "Import", pos: "n", ipa: "/ˈɪmpɔːrt/", meaning: "hàng nhập khẩu" },
        { word: "Demand", pos: "n", ipa: "/dɪˈmænd/", meaning: "nhu cầu" },
      ],
    },
    {
      type: "news",
      seconds: T.next.seconds,
      voice: T.next.voice,
      category: "MONEY",
      location: "WHAT'S NEXT",
      headline: "How high can the dollar go?",
      visual: {
        type: "board",
        kicker: "WHAT TO WATCH",
        title: "DONG PER DOLLAR",
        rows: [
          {
            label: "Central rate",
            note: "Set by the State Bank · today",
            icon: "landmark",
            value: "25,725",
            change: "+8",
            direction: "up",
            at: T.next.cues.s1 + 0.6,
          },
          {
            label: "Ceiling at banks",
            note: "Central rate + 5%",
            icon: "scale",
            value: "27,011",
            at: T.next.cues.s2 + 0.8,
          },
          {
            label: "MBS forecast",
            note: "End of 2026",
            icon: "trendingUp",
            value: "26,400–26,600",
            at: T.next.cues.s3 + 0.8,
          },
        ],
      },
      photos: [
        { ...M.sbv, until: T.next.cues.s1 + 0.3, pan: 40 },
        { ...M.sbv, mode: "backdrop", at: T.next.cues.s1 + 0.3, until: T.next.cues.s2, dim: 0.8 },
        { ...M.dollars, mode: "backdrop", at: T.next.cues.s2, dim: 0.8, zoom: "out" },
      ],
      english:
        "What's next? Today, the State Bank's **central rate** rose 8 dong, to 25,725. Banks can sell up to 5% above it, so the **ceiling** is about 27,000. Analysts at MBS Securities **forecast** 26,400 to 26,600 dong by the end of the year.",
      vietnamese:
        "Sắp tới thì sao? Hôm nay, **tỷ giá trung tâm** của Ngân hàng Nhà nước tăng 8 đồng, lên 25.725 đồng. Ngân hàng được bán cao hơn mức này tối đa 5%, nên **mức trần** khoảng 27.000 đồng. Chứng khoán MBS **dự báo** tỷ giá ở mức 26.400–26.600 đồng vào cuối năm.",
      vocab: [
        { word: "Central rate", pos: "n", ipa: "/ˈsentrəl reɪt/", meaning: "tỷ giá trung tâm" },
        { word: "Ceiling", pos: "n", ipa: "/ˈsiːlɪŋ/", meaning: "mức trần" },
        { word: "Forecast", pos: "v", ipa: "/ˈfɔːrkæst/", meaning: "dự báo" },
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
          word: "Weaken",
          pos: "v",
          ipa: "/ˈwiːkən/",
          meaning: "suy yếu",
          example: "The dollar is **weakening** around the world.",
          image: M.dollarPile.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Hike",
          pos: "n",
          ipa: "/haɪk/",
          meaning: "đợt tăng (lãi suất, giá)",
          example: "It was Europe's third rate **hike** this year.",
          image: M.boj.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Demand",
          pos: "n",
          ipa: "/dɪˈmænd/",
          meaning: "nhu cầu",
          example: "At the end of the year, **demand** for dollars goes up.",
          image: M.containers.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Forecast",
          pos: "v",
          ipa: "/ˈfɔːrkæst/",
          meaning: "dự báo",
          example: "Analysts **forecast** a higher dollar by the end of the year.",
          image: M.hcmc.src,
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
      category: "MONEY",
      location: "YOUR VIEW",
      headline: "Buy dollars now, or wait?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "BUY NOW OR WAIT?", subtitle: "Tell us in the comments" },
      art: { icon: "banknote", satellites: ["plane", "graduationCap", "wallet"] },
      photos: [{ ...M.dollars, mode: "backdrop", dim: 0.62, zoom: "out" }],
      lines: [
        { text: "Planning to **travel** or **study abroad**?", size: "md", at: T.card.cues.plan },
        { text: "Would you buy dollars **now**, or **wait**?", size: "md", at: T.card.cues.question },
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
