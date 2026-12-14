import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-15-wages.timing";

type Shot = { src: string; credit: string };

/**
 * Freely licensed photos from Wikimedia Commons, credited on screen and listed in
 * public/photos/wages-2026-12-15/CREDITS.md.
 */
const W = (slug: string) => `photos/wages-2026-12-15/${slug}.jpg`;
const TET_PHOTOS = {
  money: { src: W("gift-money"), credit: "Photo: Dangan582824 / CC BY-SA 4.0 / Wikimedia Commons" },
  counting: { src: W("counting-money"), credit: "Photo: RG72 / CC BY-SA 4.0 / Wikimedia Commons" },
  flowerStreet: { src: W("nguyen-hue-tet"), credit: "Photo: Riadchikova / CC BY-SA 4.0 / Wikimedia Commons" },
  decoration: { src: W("tet-decoration"), credit: "Photo: alex.ch / CC BY 2.0 / Wikimedia Commons" },
  peach: { src: W("peach-blossom"), credit: "Photo: Viethavvh / Public domain / Wikimedia Commons" },
  hanoiTet: { src: W("hanoi-tet"), credit: "Photo: Chen Wu / CC BY 2.0 / Wikimedia Commons" },
  shopping: { src: W("bigc-tet"), credit: "Photo: Phương Huy / CC0 / Wikimedia Commons" },
  apricot: { src: W("hoa-mai"), credit: "Photo: Phương Huy / CC0 / Wikimedia Commons" },
  sewist: { src: W("sewist"), credit: "Photo: Thomas Schoch / CC BY-SA 3.0 / Wikimedia Commons" },
  factory: { src: W("garment-factory"), credit: "Photo: Eiali / CC BY-SA 4.0 / Wikimedia Commons" },
} satisfies Record<string, Shot>;

/** Stand-ins from earlier episodes while Wikimedia Commons rate-limits the Tết photo downloads. */
const STAND_INS: Record<keyof typeof TET_PHOTOS, Shot> = {
  money: { src: "photos/gdp-2026-12-14/sbv-hq.jpg", credit: "Photo: The Hanoian / CC BY-SA 4.0 / Wikimedia Commons" },
  counting: { src: "photos/gdp-2026-12-14/sbv-hq.jpg", credit: "Photo: The Hanoian / CC BY-SA 4.0 / Wikimedia Commons" },
  flowerStreet: { src: "photos/ai-2026-12-13/hcmc-saigon.jpg", credit: "Photo: lumoplank / CC0 / Wikimedia Commons" },
  decoration: { src: "photos/ai-2026-12-13/saigon-blue-hour.jpg", credit: "Photo: Radek Kucharski / CC BY 2.0 / Wikimedia Commons" },
  peach: { src: "photos/ai-2026-12-13/saigon-blue-hour.jpg", credit: "Photo: Radek Kucharski / CC BY 2.0 / Wikimedia Commons" },
  hanoiTet: { src: "photos/ai-2026-12-13/hcmc-saigon.jpg", credit: "Photo: lumoplank / CC0 / Wikimedia Commons" },
  shopping: { src: "photos/gdp-2026-12-14/haiphong-container-ship.jpg", credit: "Photo: Nathan.cima / CC BY-SA 4.0 / Wikimedia Commons" },
  apricot: { src: "photos/gdp-2026-12-14/nui-do-bridge.jpg", credit: "Photo: Bùi Lê Việt Cường / CC BY-SA 4.0 / Wikimedia Commons" },
  sewist: { src: "photos/gdp-2026-12-14/mercedes-vietnam-factory.jpg", credit: "Photo: namisito / CC BY-SA 4.0 / Wikimedia Commons" },
  factory: { src: "photos/gdp-2026-12-14/mercedes-vietnam-factory.jpg", credit: "Photo: namisito / CC BY-SA 4.0 / Wikimedia Commons" },
};
const TET_PHOTOS_READY = false;
const M = TET_PHOTOS_READY ? TET_PHOTOS : STAND_INS;

const HOOK_CREDIT = `Photos: Wikimedia Commons (${[...new Set(Object.values(M).map((s) => s.credit.split(" / ")[1]))].join(", ")})`;
const HOOK_SHOTS = [M.money, M.flowerStreet, M.factory, M.counting, M.peach, M.shopping, M.sewist, M.apricot].map((s) => ({ src: s.src }));

/** Six ways to open the same story, one per style, for choosing an opener; the episode uses `flashcuts`. */
export const wagesHookOptions: Record<Hook["style"], Hook> = {
  counter: {
    style: "counter",
    seconds: 3.0,
    shots: HOOK_SHOTS,
    credit: HOOK_CREDIT,
    kicker: "Thưởng Tết 2027",
    figure: { value: 1.843, decimals: 3, decimalMark: ",", suffix: " TỶ" },
    subtitle: "Thưởng Tết **cao nhất** năm nay",
    english: "The biggest Tết bonus this year",
    landAt: T.hook.cues.land + 0.3,
  },
  // Chosen for the episode: the narration asks the on-screen question, and the figure slams
  // in as the voice reads it.
  flashcuts: {
    style: "flashcuts",
    seconds: T.hook.cues.land + 1.3,
    shots: HOOK_SHOTS,
    credit: HOOK_CREDIT,
    text: "Thưởng Tết năm nay **bao nhiêu?**",
    english: "How big is this year's Tết bonus?",
    reveal: { title: "1,8 TỶ", subtitle: "Mức thưởng Tết cao nhất 2027", at: T.hook.cues.land, direction: "up" },
  },
  question: {
    style: "question",
    seconds: 3.4,
    shots: HOOK_SHOTS,
    credit: HOOK_CREDIT,
    question: "Thưởng Tết cao nhất năm nay: [[1,8 tỷ]] đồng",
    english: "Guess the biggest Tết bonus this year",
    revealAt: 2.5,
  },
  versus: {
    style: "versus",
    seconds: 3.0,
    shots: [M.sewist, M.money],
    credit: HOOK_CREDIT,
    kicker: "Lương tối thiểu vùng I",
    before: { label: "2026", value: "5,31 TRIỆU" },
    after: { label: "Từ 1/1/2027", value: "5,7 TRIỆU", at: 0.9 },
    change: { text: "+390.000Đ", at: 1.8, direction: "up" },
  },
  truefalse: {
    style: "truefalse",
    seconds: 3.3,
    shots: HOOK_SHOTS,
    credit: HOOK_CREDIT,
    statement: "Thưởng Tết bình quân năm nay **dưới 9 triệu**",
    english: "The average Tết bonus is under 9 million dong",
  },
  collage: {
    style: "collage",
    seconds: 3.3,
    kicker: "THƯỞNG TẾT 2027",
    title: "1,8 TỶ",
    subtitle: "Thưởng Tết cao nhất năm nay",
    direction: "up",
    background: M.flowerStreet.src,
    photos: [
      { src: M.money.src, label: "THƯỞNG TẾT" },
      { src: M.sewist.src, label: "NGƯỜI LAO ĐỘNG" },
      { src: M.factory.src, label: "DOANH NGHIỆP FDI" },
      { src: M.counting.src, label: "LƯƠNG" },
      { src: M.peach.src, label: "TẾT 2027" },
      { src: M.shopping.src, label: "MUA SẮM" },
    ],
    credit: HOOK_CREDIT,
  },
};

/**
 * Tết bonuses and the minimum wage rise, 15 December 2026. Opens with the `flashcuts` hook
 * (the previous episode used `collage`), keeps the news format for the story, and ends on a
 * flashcard review.
 * Figures: Ministry of Home Affairs preliminary data (33 provinces and cities, to Dec 1, 2026)
 * as reported by Vietnam News Agency and VietnamNet; Decree 399/2026/ND-CP.
 */
export const wages20261215: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Jobs & pay",
  date: "December 15, 2026",
  // Kokoro af_heart, sped up 1.2x (faster than the 1.1x of earlier episodes).
  audio: "audio/wages-2026-12-15-voice.wav",
  music: "audio/wages-2026-12-15-music.wav",
  musicVolume: 0.1,
  tickers: [
    "Highest Tết 2027 bonus so far: 1.843 billion VND at an FDI firm in Ho Chi Minh City",
    "Average Tết bonus: 8.91 million VND per person, up 4% from 8.53 million",
    "Minimum wage rises 310,000–390,000 VND a month from January 1, 2027",
    "Region I minimum wage: 5.7 million VND a month under Decree 399/2026",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.hook.seconds,
      voice: T.hook.voice,
      opener: "none",
      hook: wagesHookOptions.flashcuts,
      category: "JOBS & PAY",
      location: "TẾT BONUS",
      headline: "Top Tết bonus hits 1.8 billion dong",
      visual: {
        type: "title",
        kicker: "HIGHEST TẾT BONUS 2027",
        title: "1.843 bn",
        subtitle: "VND · an FDI firm in Ho Chi Minh City",
        direction: "up",
      },
      photos: [{ ...M.money, mode: "backdrop", dim: 0.5, pan: 60 }],
      english:
        "How big is this year's Tết bonus? **1.8 billion dong.** That is the biggest Tết **bonus** reported so far this year, paid by a foreign-invested company in Ho Chi Minh City.",
      vietnamese:
        "Thưởng Tết năm nay bao nhiêu? **1,8 tỷ đồng.** Đó là mức **thưởng** Tết cao nhất được ghi nhận từ đầu mùa, do một doanh nghiệp có vốn đầu tư nước ngoài ở TP.HCM chi trả.",
      vocab: [
        { word: "Bonus", pos: "n", ipa: "/ˈboʊnəs/", meaning: "tiền thưởng" },
        { word: "Report", pos: "v", ipa: "/rɪˈpɔːrt/", meaning: "báo cáo, ghi nhận" },
      ],
    },
    {
      type: "news",
      seconds: T.average.seconds,
      voice: T.average.voice,
      category: "JOBS & PAY",
      location: "AVERAGE BONUS",
      headline: "Most workers get about 8.9 million dong",
      visual: {
        type: "stats",
        stats: [
          {
            label: "Average Tết bonus, 2027",
            value: 8.91,
            decimals: 2,
            suffix: "M VND",
            change: "+4%",
            direction: "up",
            note: "Tết 2026: 8.53M VND",
            at: T.average.cues.stat,
          },
        ],
      },
      photos: [
        {
          ...M.sewist,
          until: T.average.cues.stat,
          kicker: "MOST WORKERS",
          caption: "A garment worker in Vietnam",
          pan: -50,
        },
        { ...M.counting, mode: "backdrop", at: T.average.cues.stat, dim: 0.7, pan: 40 },
      ],
      english:
        "But most workers will get much less. The **average** Lunar New Year bonus is about 8.9 million dong, up 4 percent from last year. These are early **figures** from the Ministry of Home Affairs.",
      vietnamese:
        "Nhưng phần lớn người lao động nhận ít hơn nhiều. Thưởng Tết Nguyên đán **bình quân** khoảng 8,9 triệu đồng/người, tăng 4% so với năm ngoái. Đây là **số liệu** sơ bộ của Bộ Nội vụ.",
      vocab: [
        { word: "Average", pos: "adj", ipa: "/ˈævərɪdʒ/", meaning: "bình quân, trung bình" },
        { word: "Figure", pos: "n", ipa: "/ˈfɪɡjər/", meaning: "số liệu" },
      ],
    },
    {
      type: "news",
      seconds: T.wage.seconds,
      voice: T.wage.voice,
      category: "JOBS & PAY",
      location: "MINIMUM WAGE",
      headline: "Minimum wage rises from January 1",
      visual: {
        type: "board",
        kicker: "MINIMUM WAGE",
        title: "FROM JAN 1, 2027",
        rows: [
          { label: "Region I", note: "Big cities", icon: "building", value: "5.70M", change: "+390k", direction: "up", at: T.wage.cues.board + 0.6 },
          { label: "Region II", icon: "house", value: "5.08M", change: "+350k", direction: "up", at: T.wage.cues.board + 1.0 },
          { label: "Region III", icon: "house", value: "4.45M", change: "+310k", direction: "up", at: T.wage.cues.board + 1.4 },
          { label: "Region IV", icon: "house", value: "4.04M", change: "+340k", direction: "up", at: T.wage.cues.board + 1.8 },
        ],
      },
      photos: [
        {
          ...M.factory,
          until: T.wage.cues.board,
          kicker: "GOOD NEWS",
          caption: "Higher pay from January 1",
          pan: 50,
        },
        { ...M.flowerStreet, mode: "backdrop", at: T.wage.cues.board, dim: 0.78, pan: -40 },
      ],
      english:
        "There is more good news. From January 1, the **minimum wage** goes up by 310,000 to 390,000 dong a month. In Region I, the big cities, it **rises** from 5.31 to 5.7 million dong.",
      vietnamese:
        "Còn một tin vui nữa. Từ ngày 1/1, **lương tối thiểu** tăng thêm 310.000 – 390.000 đồng/tháng. Ở Vùng I, gồm các đô thị lớn, mức lương **tăng** từ 5,31 lên 5,7 triệu đồng.",
      vocab: [
        { word: "Minimum wage", pos: "n", ipa: "/ˈmɪnɪməm weɪdʒ/", meaning: "lương tối thiểu" },
        { word: "Rise", pos: "v", ipa: "/raɪz/", meaning: "tăng" },
      ],
    },
    {
      type: "news",
      seconds: T.rule.seconds,
      voice: T.rule.voice,
      category: "JOBS & PAY",
      location: "EXPLAINER",
      headline: "What is a minimum wage?",
      visual: {
        type: "flow",
        kicker: "THE RULE",
        title: "MINIMUM WAGE",
        nodes: [
          { label: "Employer", note: "The company", icon: "building", at: T.rule.cues.flow },
          { label: "Worker", note: "Labour contract", icon: "user", at: T.rule.cues.flow + 0.6 },
        ],
        arrows: ["pays at least the minimum"],
      },
      photos: [
        {
          ...M.factory,
          until: T.rule.cues.flow,
          kicker: "EXPLAINER",
          caption: "Who pays the minimum wage?",
          pan: -40,
        },
        { ...M.sewist, mode: "backdrop", at: T.rule.cues.flow, dim: 0.78, pan: 40 },
      ],
      english:
        "So what is a minimum wage? It is the lowest pay an **employer** can legally offer. The new rates **take effect** under Decree 399.",
      vietnamese:
        "Vậy lương tối thiểu là gì? Đó là mức lương thấp nhất mà **người sử dụng lao động** được phép trả. Mức lương mới **có hiệu lực** theo Nghị định 399.",
      vocab: [
        { word: "Employer", pos: "n", ipa: "/ɪmˈplɔɪər/", meaning: "người sử dụng lao động" },
        { word: "Take effect", pos: "phr v", ipa: "/teɪk ɪˈfekt/", meaning: "có hiệu lực" },
      ],
    },
    {
      type: "review",
      seconds: T.review.seconds,
      voice: T.review.voice,
      kicker: "QUICK REVIEW",
      title: "Ôn nhanh 4 từ",
      cards: [
        {
          word: "Bonus",
          pos: "n",
          ipa: "/ˈboʊnəs/",
          meaning: "tiền thưởng",
          example: "My company pays a **bonus** before Tết.",
          image: M.money.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Average",
          pos: "adj",
          ipa: "/ˈævərɪdʒ/",
          meaning: "bình quân, trung bình",
          example: "The **average** bonus is up 4%.",
          image: M.sewist.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Minimum wage",
          pos: "n",
          ipa: "/ˈmɪnɪməm weɪdʒ/",
          meaning: "lương tối thiểu",
          example: "The **minimum wage** rises in January.",
          image: M.factory.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Take effect",
          pos: "phr v",
          ipa: "/teɪk ɪˈfekt/",
          meaning: "có hiệu lực",
          example: "The new rules **take effect** next year.",
          image: M.flowerStreet.src,
          at: T.review.cues.c4 - 0.35,
          flipAt: T.review.cues.f4 - 0.1,
        },
      ],
      cta: { text: "Lưu video để ôn lại", at: T.review.cues.cta },
      credit: HOOK_CREDIT,
    },
    {
      type: "card",
      seconds: T.card.seconds,
      voice: T.card.voice,
      category: "JOBS & PAY",
      location: "YOUR VIEW",
      headline: "Is your Tết bonus bigger this year?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "BIGGER BONUS?", subtitle: "Tell us in the comments" },
      art: { icon: "question", satellites: ["wallet", "gem", "users"] },
      photos: [{ ...M.peach, mode: "backdrop", dim: 0.62, zoom: "out" }],
      lines: [
        { text: "Is your **Tết bonus** bigger this year?", size: "md", at: T.card.cues.question },
        { text: "Bình luận cho tụi mình biết nhé!", size: "sm", soft: true, at: T.card.cues.question + 1.6 },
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
