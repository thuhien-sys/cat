import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-16-fed.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * Photos in public/photos/fed-2026-12-16/, all public domain (US government works marked
 * public domain on Flickr) or CC0, so the video shows no credit line; CREDITS.md lists them.
 */
const P = (slug: string) => `photos/fed-2026-12-16/${slug}.jpg`;
const M = {
  fedBuilding: { src: P("fed-building"), credit: "" },
  fomcRoom: { src: P("fomc-room"), credit: "" },
  fomcTable: { src: P("fomc-table"), credit: "" },
  dollars: { src: P("dollars"), credit: "", focus: "50% 45%" },
  dollarPile: { src: P("dollar-pile"), credit: "", focus: "55% 50%" },
  gold: { src: P("gold"), credit: "" },
  goldDollars: { src: P("gold-dollars"), credit: "", focus: "48% 50%" },
} satisfies Record<string, Shot>;

/** The channel's own photo of Tết shopping on Hàng Mã street, from the Dec 15 episode. */
const PRICES = "photos/wages-2026-12-15/hang-ma-street.jpg";

const HOOK_SHOTS: Shot[] = [M.goldDollars, M.fedBuilding, M.dollars, M.fomcRoom, M.gold, M.dollarPile, M.fomcTable, M.goldDollars];
const shots = HOOK_SHOTS.map(({ src, focus }) => ({ src, focus }));

/**
 * Four ways to open the story, one per style not used in the last two episodes (collage on
 * Dec 14, flashcuts on Dec 15). The episode uses `truefalse`: the narration reads the claim,
 * and the gold scene answers it ("False").
 */
export const fedHookOptions = {
  truefalse: {
    style: "truefalse",
    seconds: T.hook.cues.find + 0.4,
    shots,
    statement: "Mỹ tăng lãi suất thì **vàng tăng giá**",
    english: "When America raises interest rates, gold gets more expensive",
  },
  versus: {
    style: "versus",
    seconds: 3.0,
    shots: [M.fomcRoom, M.fedBuilding],
    kicker: "Lãi suất Fed",
    before: { label: "Trước 9/12", value: "3,75–4%" },
    after: { label: "Từ 10/12", value: "4–4,25%", at: 0.9 },
    change: { text: "+0,25 ĐIỂM %", at: 1.8, direction: "up" },
  },
  counter: {
    style: "counter",
    seconds: 3.0,
    shots,
    kicker: "Lãi suất Fed",
    figure: { value: 4.25, decimals: 2, decimalMark: ",", suffix: "%" },
    subtitle: "Fed **tăng lãi suất** lần 2 trong năm",
    english: "The Fed's second rate hike this year",
    landAt: 1.9,
  },
  question: {
    style: "question",
    seconds: 3.4,
    shots,
    question: "Fed tăng lãi suất, giá vàng [[giảm 65 USD]]",
    english: "The Fed raised rates. What happened to gold?",
    revealAt: 2.5,
  },
} satisfies Record<string, Hook>;

/**
 * The Fed's December rate hike and what it did to the dollar and gold, 16 December 2026.
 * Opens with the `truefalse` hook and answers it in the gold scene, keeps the news format for
 * the story, and ends on a flashcard review.
 * Figures: FOMC decision of December 9, 2026 (target range 4.00–4.25%, second hike of 2026,
 * median projection 4.6% for end-2027); State Bank of Vietnam central rate and Vietcombank
 * quotes on the morning of December 15, 2026; world gold price early on December 15, 2026.
 */
export const fed20261216: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Money & markets",
  date: "December 16, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/fed-2026-12-16-voice.wav",
  music: "audio/fed-2026-12-16-music.wav",
  musicVolume: 0.1,
  tickers: [
    "The Fed raises its key rate by 0.25 point to 4.00–4.25%, its second hike of 2026",
    "Fed officials see more rate hikes in 2027",
    "State Bank of Vietnam central rate: 25,701 VND per US dollar on December 15",
    "Vietcombank sells US dollars at 26,180 VND",
    "World gold near $3,666 an ounce, down about $65",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.hook.seconds,
      voice: T.hook.voice,
      opener: "none",
      hook: fedHookOptions.truefalse,
      category: "MONEY & MARKETS",
      location: "FED RATE HIKE",
      headline: "The Fed raises rates again",
      visual: {
        type: "title",
        kicker: "US KEY INTEREST RATE",
        title: "4–4.25%",
        subtitle: "+0.25 point · December 9, 2026",
        direction: "up",
      },
      photos: [{ ...M.fedBuilding, mode: "backdrop", dim: 0.55, pan: 50 }],
      english:
        "True or false: when America raises **interest rates**, gold gets more expensive? Let's find out. Last week, the US central bank raised its key interest rate to 4–4.25%. It was the second **hike** this year.",
      vietnamese:
        "Đúng hay sai: Mỹ tăng **lãi suất** thì vàng tăng giá? Cùng tìm hiểu nhé. Tuần trước, ngân hàng trung ương Mỹ (Fed) nâng lãi suất chủ chốt lên 4–4,25%. Đây là **đợt tăng** thứ hai trong năm nay.",
      vocab: [
        { word: "Interest rate", pos: "n", ipa: "/ˈɪntrəst reɪt/", meaning: "lãi suất" },
        { word: "Hike", pos: "n", ipa: "/haɪk/", meaning: "đợt tăng (lãi suất, giá)" },
      ],
    },
    {
      type: "news",
      seconds: T.why.seconds,
      voice: T.why.voice,
      category: "MONEY & MARKETS",
      location: "WHY?",
      headline: "The Fed is fighting inflation",
      visual: {
        type: "flow",
        kicker: "THE PLAN",
        title: "COOLING PRICES",
        nodes: [
          { label: "Higher rates", note: "Loans cost more", icon: "percent", at: T.why.cues.flow },
          { label: "Less spending", note: "People borrow less", icon: "wallet", at: T.why.cues.flow + 1.0 },
          { label: "Lower inflation", note: "Target: 2%", icon: "trendingDown", at: T.why.cues.target },
        ],
        arrows: ["cools borrowing", "cools prices"],
      },
      photos: [
        { ...M.fomcTable, until: T.why.cues.flow, pan: -40 },
        { ...M.fomcRoom, mode: "backdrop", at: T.why.cues.flow, dim: 0.78, pan: 40 },
      ],
      english:
        "Why did the Fed do it? Prices in America are still rising too fast. The Fed wants **inflation** back at its 2% **target**. And its officials expect more hikes next year.",
      vietnamese:
        "Vì sao Fed làm vậy? Giá cả ở Mỹ vẫn tăng quá nhanh. Fed muốn kéo **lạm phát** về **mục tiêu** 2%. Các quan chức Fed còn dự kiến tăng lãi suất thêm trong năm tới.",
      vocab: [
        { word: "Inflation", pos: "n", ipa: "/ɪnˈfleɪʃən/", meaning: "lạm phát" },
        { word: "Target", pos: "n", ipa: "/ˈtɑːrɡɪt/", meaning: "mục tiêu" },
      ],
    },
    {
      type: "news",
      seconds: T.dollar.seconds,
      voice: T.dollar.voice,
      category: "MONEY & MARKETS",
      location: "US DOLLAR",
      headline: "A stronger dollar",
      visual: {
        type: "stats",
        stats: [
          {
            label: "Vietcombank sells 1 US dollar",
            value: 26180,
            suffix: " VND",
            note: "Central rate: 25,701 VND (Dec 15)",
            at: T.dollar.cues.stat,
          },
        ],
      },
      photos: [
        { ...M.dollars, until: T.dollar.cues.stat, pan: 50 },
        { ...M.dollarPile, mode: "backdrop", at: T.dollar.cues.stat, dim: 0.72, pan: -40 },
      ],
      english:
        "Higher US rates also make the dollar **stronger**. This week, Vietcombank sells one dollar for about 26,180 dong. The State Bank's official **exchange rate** is about 25,700.",
      vietnamese:
        "Lãi suất Mỹ cao hơn cũng khiến đồng đô la **mạnh lên**. Tuần này, Vietcombank bán ra khoảng 26.180 đồng/USD. **Tỷ giá** trung tâm của Ngân hàng Nhà nước quanh 25.700 đồng.",
      vocab: [
        { word: "Strong", pos: "adj", ipa: "/strɔːŋ/", meaning: "mạnh" },
        { word: "Exchange rate", pos: "n", ipa: "/ɪksˈtʃeɪndʒ reɪt/", meaning: "tỷ giá" },
      ],
    },
    {
      type: "news",
      seconds: T.gold.seconds,
      voice: T.gold.voice,
      category: "MONEY & MARKETS",
      location: "GOLD",
      headline: "True or false? False: gold fell",
      visual: {
        type: "stats",
        stats: [
          {
            label: "World gold price",
            value: 3666,
            suffix: " USD/oz",
            change: "−$65",
            direction: "down",
            note: "SJC gold bars: about 135M VND a tael",
            at: T.gold.cues.stat,
          },
        ],
      },
      photos: [
        { ...M.gold, until: T.gold.cues.stat, pan: -50 },
        { ...M.gold, mode: "backdrop", at: T.gold.cues.stat, dim: 0.75, zoom: "out" },
      ],
      english:
        "And gold? It **fell**. World gold dropped about $65, to around $3,666 an ounce. So the answer is false! Gold pays no interest, so higher rates make it less **attractive**.",
      vietnamese:
        "Còn vàng thì sao? Vàng **giảm**. Giá vàng thế giới mất khoảng 65 USD, xuống quanh 3.666 USD/ounce. Vậy đáp án là: Sai! Vàng không sinh lãi, nên khi lãi suất tăng, vàng kém **hấp dẫn** hơn.",
      vocab: [
        { word: "Fall", pos: "v", ipa: "/fɔːl/", meaning: "giảm" },
        { word: "Attractive", pos: "adj", ipa: "/əˈtræktɪv/", meaning: "hấp dẫn" },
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
          word: "Interest rate",
          pos: "n",
          ipa: "/ˈɪntrəst reɪt/",
          meaning: "lãi suất",
          example: "The Fed raised its **interest rate**.",
          image: M.fedBuilding.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Hike",
          pos: "n",
          ipa: "/haɪk/",
          meaning: "đợt tăng (lãi suất, giá)",
          example: "It was the second **hike** this year.",
          image: M.fomcRoom.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Exchange rate",
          pos: "n",
          ipa: "/ɪksˈtʃeɪndʒ reɪt/",
          meaning: "tỷ giá",
          example: "Check the **exchange rate** before you travel.",
          image: M.dollars.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Inflation",
          pos: "n",
          ipa: "/ɪnˈfleɪʃən/",
          meaning: "lạm phát",
          example: "The Fed wants lower **inflation**.",
          image: PRICES,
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
      category: "MONEY & MARKETS",
      location: "YOUR VIEW",
      headline: "Gold or dollars?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "GOLD OR DOLLARS?", subtitle: "Tell us in the comments" },
      art: { icon: "question", satellites: ["coins", "banknote", "gem"] },
      photos: [{ ...M.goldDollars, mode: "backdrop", dim: 0.62, zoom: "out" }],
      lines: [{ text: "**Gold** or **dollars**: which would you keep right now?", size: "md", at: T.card.cues.question }],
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
