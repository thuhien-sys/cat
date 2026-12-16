import { Episode, Hook, StoryShot } from "../NewsBrief/types";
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

const shot = (src: string, at: number, extra: Partial<StoryShot> = {}): StoryShot => ({ src, at, ...extra });

/**
 * Vietnam and the US close their trade talks, 16 December 2026: the first episode in the
 * full-screen "story" edit (src/NewsBrief/Story.tsx) instead of the news screen.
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
  source: "Trade",
  date: "December 16, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/trade-2026-12-16-voice.wav",
  music: "audio/trade-2026-12-16-music.wav",
  musicVolume: 0.1,
  tickers: [],
  scenes: [
    {
      type: "story",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      hook: tradeHookOptions.moment,
      chapter: "THE NUMBER",
      shots: [shot(M.garmentWorkers, 0, { focus: "45% 50%" }), shot(M.portAerial, T.intro.cues.s2, { zoom: "out" })],
      lines: [
        {
          en: "Vietnam and America have just closed a **trade deal**.",
          vi: "Việt Nam và Mỹ vừa chốt một **thỏa thuận thương mại**.",
          at: T.intro.cues.s0,
        },
        { en: "**$179 billion.**", vi: "179 tỷ USD.", at: T.intro.cues.s1 },
        {
          en: "That's how much Vietnam sold to America in just 11 months.",
          vi: "Đó là giá trị hàng Việt Nam bán sang Mỹ chỉ trong 11 tháng.",
          at: T.intro.cues.s2,
        },
      ],
      stickers: [
        {
          type: "route",
          at: T.intro.cues.s1,
          from: "VIỆT NAM",
          to: "HOA KỲ",
          label: "179 tỷ USD",
          note: "hàng Việt bán sang Mỹ · 11 tháng 2026",
        },
      ],
      vocab: [
        // Shown once the hook has gone.
        { word: "Trade deal", pos: "n", ipa: "/ˈtreɪd diːl/", meaning: "thỏa thuận thương mại", at: MOMENT_SECONDS },
      ],
    },
    {
      type: "story",
      seconds: T.deal.seconds,
      voice: T.deal.voice,
      chapter: "THE DEAL",
      shots: [shot(M.miamiPort, 0, { pan: 60 }), shot(M.containerYard, T.deal.cues.s2, { zoom: "out" })],
      lines: [
        {
          en: "On December 14, in Miami, their leaders signed a joint statement.",
          vi: "Ngày 14/12 tại Miami (Mỹ), lãnh đạo hai nước ký Tuyên bố chung.",
          at: T.deal.cues.s0,
        },
        {
          en: "It ends the **negotiation** of a new trade agreement.",
          vi: "Văn kiện này kết thúc **đàm phán** một hiệp định thương mại mới.",
          at: T.deal.cues.s1,
        },
        { en: "But it is not final yet.", vi: "Nhưng đây chưa phải bản cuối cùng.", at: T.deal.cues.s2 },
        {
          en: "Both sides must still sign the agreement officially.",
          vi: "Hai bên vẫn phải ký chính thức hiệp định.",
          at: T.deal.cues.s3,
        },
      ],
      stickers: [
        {
          type: "document",
          at: T.deal.cues.s0,
          kicker: "TUYÊN BỐ CHUNG",
          title: "JOINT STATEMENT",
          meta: "14/12/2026 · Miami, Mỹ · bên lề G20",
          stamp: { text: "KẾT THÚC ĐÀM PHÁN", at: T.deal.cues.neg },
          note: { text: "Chưa ký chính thức", at: T.deal.cues.s2 },
        },
      ],
      vocab: [
        { word: "Negotiation", pos: "n", ipa: "/nɪˌɡoʊʃiˈeɪʃən/", meaning: "cuộc đàm phán", at: T.deal.cues.neg },
      ],
    },
    {
      type: "story",
      seconds: T.offer.seconds,
      voice: T.offer.voice,
      chapter: "VIETNAM'S OFFER",
      shots: [shot(M.containers, 0, { pan: -60 }), shot(M.portAerial, T.offer.cues.s3, { zoom: "in" })],
      lines: [
        { en: "What does Vietnam offer?", vi: "Việt Nam cam kết những gì?", at: T.offer.cues.s0 },
        {
          en: "It will cut **tariffs** to zero on all American industrial goods and most farm products.",
          vi: "Đưa **thuế** về 0% với mọi hàng công nghiệp và phần lớn nông sản Mỹ.",
          at: T.offer.cues.s1,
        },
        {
          en: "It will also accept cars built to American standards.",
          vi: "Công nhận ô tô sản xuất theo tiêu chuẩn Mỹ.",
          at: T.offer.cues.s2,
        },
        {
          en: "And companies signed deals worth about $140 billion, mostly for Boeing planes.",
          vi: "Doanh nghiệp hai nước ký hợp đồng khoảng 140 tỷ USD, phần lớn là máy bay Boeing.",
          at: T.offer.cues.s3,
        },
      ],
      stickers: [
        {
          type: "checklist",
          at: T.offer.cues.s0,
          kicker: "VIỆT NAM CAM KẾT",
          items: [
            { text: "Thuế **0%** với mọi hàng công nghiệp Mỹ", icon: "factory", at: T.offer.cues.tariff },
            { text: "và phần lớn nông sản Mỹ", icon: "wheat", at: T.offer.cues.farm },
            { text: "Công nhận ô tô đạt **chuẩn Mỹ**", icon: "car", at: T.offer.cues.s2 },
            { text: "Hợp đồng **~140 tỷ USD**, phần lớn là máy bay Boeing", icon: "plane", at: T.offer.cues.s3 },
          ],
        },
      ],
      vocab: [{ word: "Tariff", pos: "n", ipa: "/ˈtærɪf/", meaning: "thuế quan", at: T.offer.cues.tariff }],
    },
    {
      type: "story",
      seconds: T.open.seconds,
      voice: T.open.voice,
      chapter: "WHAT'S NEXT",
      shots: [
        shot(M.factoryGate, 0, { pan: 50 }),
        shot(M.garmentWorkers, T.open.cues.s2, { zoom: "out" }),
        shot(M.portAerial, T.open.cues.s3, { pan: -60 }),
      ],
      lines: [
        { en: "What about American tariffs on Vietnamese goods?", vi: "Còn thuế Mỹ áp lên hàng Việt Nam thì sao?", at: T.open.cues.s0 },
        { en: "That rate has not been announced yet.", vi: "Mức thuế này chưa được công bố.", at: T.open.cues.s1 },
        {
          en: "It matters, because America is Vietnam's biggest **export** market.",
          vi: "Điều này quan trọng, vì Mỹ là thị trường **xuất khẩu** lớn nhất của Việt Nam.",
          at: T.open.cues.s2,
        },
        {
          en: "And this year, Vietnam's exports are heading for a record of $600 billion.",
          vi: "Năm nay, xuất khẩu của Việt Nam đang hướng tới kỷ lục 600 tỷ USD.",
          at: T.open.cues.s3,
        },
      ],
      stickers: [
        {
          type: "unknown",
          at: T.open.cues.s0,
          kicker: "THUẾ MỸ ÁP LÊN HÀNG VIỆT",
          value: "?%",
          badge: { text: "CHƯA CÔNG BỐ", at: T.open.cues.s1 },
        },
        {
          type: "figure",
          at: T.open.cues.s2,
          kicker: "MỸ: THỊ TRƯỜNG XUẤT KHẨU SỐ 1",
          value: 31.7,
          decimals: 1,
          suffix: "%",
          note: "xuất khẩu của Việt Nam đi Mỹ · 179 tỷ USD trong 11 tháng",
        },
        {
          type: "goal",
          at: T.open.cues.s3,
          kicker: "XUẤT KHẨU CẢ NƯỚC 2026",
          current: 564.7,
          goal: 600,
          unit: "tỷ USD",
          currentLabel: "sau 11 tháng",
          goalLabel: "600 tỷ · KỶ LỤC?",
        },
      ],
      vocab: [{ word: "Export", pos: "n", ipa: "/ˈekspɔːrt/", meaning: "xuất khẩu", at: T.open.cues.export }],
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
      type: "story",
      seconds: T.card.seconds,
      voice: T.card.voice,
      chapter: "YOUR VIEW",
      shots: [shot(M.portAerial, 0, { zoom: "out" })],
      lines: [],
      stickers: [
        {
          type: "question",
          at: T.card.cues.question - 0.2,
          kicker: "BẠN NGHĨ SAO?",
          english: "Which Vietnamese **industry** will gain the most from this deal?",
          text: "Ngành nào của Việt Nam hưởng lợi nhiều nhất từ thỏa thuận này?",
        },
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
