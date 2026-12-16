import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-16-trade.timing";

/**
 * Photos in public/photos/trade-2026-12-16/ are CC0 (see CREDITS.md there), and the two from
 * the Dec 15 episode are the channel's own, so the video shows no credit line.
 */
const P = (slug: string) => `photos/trade-2026-12-16/${slug}.jpg`;
const M = {
  miamiPort: P("miami-port"),
  portAerial: P("port-aerial"),
  containers: P("containers"),
  containerYard: P("container-yard"),
  /**
   * A CC0 handshake drawing with the sleeves recoloured as the two flags: a symbol, standing in
   * for the leaders' handshake, which no free footage shows.
   */
  handshake: "photos/trade-2026-12-16/handshake-flags.png",
  /** The channel's own photos, from the Dec 15 episode. */
  garmentWorkers: "photos/wages-2026-12-15/garment-workers.jpg",
  factoryGate: "photos/wages-2026-12-15/factory-gate.jpg",
};

const HOOK_SHOTS = [M.garmentWorkers, M.portAerial, M.containers, M.miamiPort, M.containerYard, M.factoryGate].map(
  (src) => ({ src }),
);

/** How long the opening "moment" lasts; the voice comes in on the handshake, 1.25 s in. */
const MOMENT_SECONDS = 4.2;

/**
 * Ways to open, none of them used in the last two episodes (flashcuts on Dec 15, true/false
 * this morning). The episode uses `moment`, the viewer's idea: camera flashes and a crowd, then
 * on the handshake the headline and the figure. The narration names the deal on the handshake
 * and says "one hundred seventy nine billion dollars" just after the figure lands.
 */
export const tradeHookOptions = {
  moment: {
    style: "moment",
    seconds: MOMENT_SECONDS,
    at: 1.2,
    shots: [{ src: M.handshake, fit: "contain" }],
    backdrop: M.miamiPort,
    dateline: "MIAMI · 14/12/2026",
    teaser: "Điều gì vừa xảy ra ở **Miami?**",
    // Where each sleeve's cuff ends, at the drawing's top and bottom edges.
    approach: { left: [0.363, 0.183], right: [0.584, 0.801] },
    headline: "Việt – Mỹ **chốt đàm phán** thương mại",
    english: "Vietnam and the US close a trade deal",
    figure: { kicker: "Hàng Việt sang Mỹ · 11 tháng", value: { value: 179, suffix: " tỷ USD" }, at: 2.4 },
  },
  counter: {
    style: "counter",
    seconds: 3.0,
    shots: HOOK_SHOTS,
    kicker: "Hàng Việt bán sang Mỹ",
    figure: { value: 179, suffix: " tỷ USD" },
    subtitle: "chỉ trong **11 tháng** năm 2026",
    english: "Vietnam's sales to America in 11 months",
    landAt: 1.6,
  },
  question: {
    style: "question",
    seconds: 3.4,
    shots: HOOK_SHOTS,
    question: "Việt – Mỹ chốt đàm phán thương mại: [[ai được gì?]]",
    english: "Vietnam and the US closed a trade deal. Who gets what?",
    revealAt: 2.4,
  },
  collage: {
    style: "collage",
    seconds: 3.2,
    kicker: "HÀNG VIỆT SANG MỸ · 11 THÁNG",
    title: "179 TỶ USD",
    subtitle: "Việt – Mỹ chốt đàm phán thương mại",
    background: M.portAerial,
    photos: [
      { src: M.garmentWorkers, label: "Dệt may" },
      { src: M.containers, label: "Container" },
      { src: M.miamiPort, label: "Miami" },
      { src: M.containerYard, label: "Cảng" },
      { src: M.factoryGate, label: "Nhà máy" },
      { src: M.portAerial, label: "Xuất khẩu" },
    ],
  },
} satisfies Record<string, Hook>;

/**
 * Vietnam and the US close their trade talks, 16 December 2026, in the classic news form (as
 * the Fed episode), opened by the handshake "moment" hook.
 * Facts: joint statement signed in Miami on December 14 (US time) at the G20, ending talks on
 * the Agreement on Reciprocal, Fair and Balanced Trade; not yet signed or in force. Per USTR
 * and the White House, Vietnam cuts tariffs to 0% on all US industrial goods and most farm
 * goods and accepts US vehicle standards; business deals near $140 billion, Boeing near $100
 * billion. The US tariff on Vietnamese goods is not yet announced. Customs figures for
 * January–November 2026: exports to the US $179.03 billion (31.7% of all exports), total
 * exports $564.68 billion.
 */
export const trade20261216: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Trade & economy",
  date: "December 16, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/trade-2026-12-16-voice.wav",
  music: "audio/trade-2026-12-16-music.wav",
  musicVolume: 0.1,
  tickers: [
    "Vietnam and the US sign a joint statement ending talks on a reciprocal trade agreement",
    "Vietnam's exports to the US: $179 billion in January–November, up 29%",
    "Vietnam's total exports: $564.7 billion in 11 months, up 31%",
    "Vietnam–US two-way trade passes $200 billion for the first time",
    "US tariff rate on Vietnamese goods: not announced yet",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: tradeHookOptions.moment,
      category: "TRADE",
      location: "TRADE DEAL",
      headline: "Vietnam and the US close their trade talks",
      visual: {
        type: "title",
        kicker: "VIETNAM'S SALES TO THE US",
        title: "$179 BILLION",
        subtitle: "January–November 2026 · up 29%",
        direction: "up",
      },
      photos: [{ src: M.portAerial, credit: "", mode: "backdrop", dim: 0.55, zoom: "out" }],
      english:
        "Vietnam and America have just **closed** a **trade deal**. $179 billion: that's how much Vietnam **sold** to America in just 11 months.",
      vietnamese:
        "Việt Nam và Mỹ vừa **chốt** một **thỏa thuận thương mại**. 179 tỷ USD: đó là giá trị hàng Việt Nam **bán** sang Mỹ chỉ trong 11 tháng.",
      vocab: [
        { word: "Close", pos: "v", ipa: "/kloʊz/", meaning: "chốt, hoàn tất" },
        { word: "Trade deal", pos: "n", ipa: "/ˈtreɪd diːl/", meaning: "thỏa thuận thương mại" },
        { word: "Sell – sold", pos: "v", ipa: "/sel/ – /soʊld/", meaning: "bán – đã bán" },
      ],
    },
    {
      type: "news",
      seconds: T.deal.seconds,
      voice: T.deal.voice,
      category: "TRADE",
      location: "THE DEAL",
      headline: "A joint statement, signed in Miami",
      visual: {
        type: "flow",
        kicker: "THE PROCESS",
        title: "NOT FINAL YET",
        nodes: [
          { label: "Joint statement", note: "Dec 14 · Miami", icon: "fileText", at: T.deal.cues.s0 + 0.6 },
          { label: "Talks concluded", note: "Negotiation ends", icon: "handshake", at: T.deal.cues.neg },
          { label: "Official signing", note: "Not yet", icon: "flag", at: T.deal.cues.s3 },
        ],
        arrows: ["ends talks", "next step"],
      },
      photos: [
        { src: M.miamiPort, credit: "", until: T.deal.cues.s1, pan: 60 },
        { src: M.containerYard, credit: "", mode: "backdrop", at: T.deal.cues.s1, dim: 0.75, zoom: "out" },
      ],
      english:
        "On December 14, in Miami, their leaders signed a **joint statement**. It ends the **negotiation** of a new trade agreement. But it is not final yet. Both sides must still sign the agreement **officially**.",
      vietnamese:
        "Ngày 14/12 tại Miami (Mỹ), lãnh đạo hai nước ký **Tuyên bố chung**. Văn kiện này kết thúc **đàm phán** một hiệp định thương mại mới. Nhưng đây chưa phải bản cuối cùng: hai bên vẫn phải ký **chính thức** hiệp định.",
      vocab: [
        { word: "Joint statement", pos: "n", ipa: "/ˌdʒɔɪnt ˈsteɪtmənt/", meaning: "tuyên bố chung" },
        { word: "Negotiation", pos: "n", ipa: "/nɪˌɡoʊʃiˈeɪʃən/", meaning: "cuộc đàm phán" },
        { word: "Officially", pos: "adv", ipa: "/əˈfɪʃəli/", meaning: "một cách chính thức" },
      ],
    },
    {
      type: "news",
      seconds: T.offer.seconds,
      voice: T.offer.voice,
      category: "TRADE",
      location: "VIETNAM'S OFFER",
      headline: "Zero tariffs on US industrial goods",
      visual: {
        type: "points",
        label: "VIETNAM WILL",
        points: [
          "Cut tariffs to 0% on all US industrial goods",
          "...and on most US farm products",
          "Accept cars built to US standards",
          "Deals of about $140 billion, mostly Boeing planes",
        ],
        icons: ["factory", "wheat", "car", "plane"],
        pointsAt: [T.offer.cues.tariff, T.offer.cues.farm, T.offer.cues.s2, T.offer.cues.s3],
      },
      photos: [
        { src: M.containers, credit: "", until: T.offer.cues.tariff, pan: -50 },
        { src: M.containers, credit: "", mode: "backdrop", at: T.offer.cues.tariff, dim: 0.78, zoom: "out" },
      ],
      english:
        "What does Vietnam offer? It will cut **tariffs** to zero on all American **industrial goods** and most farm products. It will also accept cars built to American **standards**. And companies signed deals worth about $140 billion, mostly for Boeing planes.",
      vietnamese:
        "Việt Nam cam kết những gì? Đưa **thuế** về 0% với mọi **hàng công nghiệp** và phần lớn nông sản Mỹ. Công nhận ô tô sản xuất theo **tiêu chuẩn** Mỹ. Doanh nghiệp hai nước ký hợp đồng khoảng 140 tỷ USD, phần lớn là máy bay Boeing.",
      vocab: [
        { word: "Tariff", pos: "n", ipa: "/ˈtærɪf/", meaning: "thuế quan" },
        { word: "Industrial goods", pos: "n", ipa: "/ɪnˈdʌstriəl ɡʊdz/", meaning: "hàng công nghiệp" },
        { word: "Standard", pos: "n", ipa: "/ˈstændərd/", meaning: "tiêu chuẩn" },
      ],
    },
    {
      type: "news",
      seconds: T.open.seconds,
      voice: T.open.voice,
      category: "TRADE",
      location: "WHAT'S NEXT",
      headline: "The US tariff rate: not announced yet",
      visual: {
        type: "board",
        kicker: "TRADE WATCH",
        title: "VIETNAM AND THE US",
        rows: [
          { label: "US tariff on Vietnamese goods", icon: "percent", value: "?", note: "Not announced yet", at: T.open.cues.s1 },
          { label: "US share of Vietnam's exports", icon: "ship", value: "31.7%", note: "The biggest market", at: T.open.cues.export },
          {
            label: "Vietnam's exports, Jan–Nov",
            icon: "trendingUp",
            value: "$564.7bn",
            change: "+31%",
            direction: "up",
            note: "Heading for $600bn",
            at: T.open.cues.s3,
          },
        ],
      },
      photos: [
        { src: M.factoryGate, credit: "", until: T.open.cues.s1, pan: 40 },
        { src: M.portAerial, credit: "", mode: "backdrop", at: T.open.cues.s1, dim: 0.8, zoom: "in" },
      ],
      english:
        "What about American tariffs on Vietnamese goods? That rate has not been **announced** yet. It matters, because America is Vietnam's biggest **export** market. And this year, Vietnam's exports are heading for a **record** of $600 billion.",
      vietnamese:
        "Còn thuế Mỹ áp lên hàng Việt Nam thì sao? Mức thuế này chưa được **công bố**. Điều này quan trọng, vì Mỹ là thị trường **xuất khẩu** lớn nhất của Việt Nam. Năm nay, xuất khẩu của Việt Nam đang hướng tới **kỷ lục** 600 tỷ USD.",
      vocab: [
        { word: "Announce", pos: "v", ipa: "/əˈnaʊns/", meaning: "công bố" },
        { word: "Export", pos: "n", ipa: "/ˈekspɔːrt/", meaning: "xuất khẩu" },
        { word: "Record", pos: "n", ipa: "/ˈrekərd/", meaning: "kỷ lục" },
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
          word: "Trade deal",
          pos: "n",
          ipa: "/ˈtreɪd diːl/",
          meaning: "thỏa thuận thương mại",
          example: "Vietnam and the US closed a **trade deal**.",
          image: M.miamiPort,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Negotiation",
          pos: "n",
          ipa: "/nɪˌɡoʊʃiˈeɪʃən/",
          meaning: "cuộc đàm phán",
          example: "The **negotiation** is over.",
          image: M.containerYard,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Tariff",
          pos: "n",
          ipa: "/ˈtærɪf/",
          meaning: "thuế quan",
          example: "Vietnam will cut **tariffs** on American goods.",
          image: M.containers,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Export",
          pos: "n",
          ipa: "/ˈekspɔːrt/",
          meaning: "xuất khẩu",
          example: "America is Vietnam's biggest **export** market.",
          image: M.garmentWorkers,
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
      category: "TRADE",
      location: "YOUR VIEW",
      headline: "Who gains the most?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "WHO GAINS MOST?", subtitle: "Tell us in the comments" },
      art: { icon: "question", satellites: ["factory", "cpu", "wheat"] },
      photos: [{ src: M.portAerial, credit: "", mode: "backdrop", dim: 0.62, zoom: "out" }],
      lines: [{ text: "Which Vietnamese **industry** will gain the most from this deal?", size: "md", at: T.card.cues.question }],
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
