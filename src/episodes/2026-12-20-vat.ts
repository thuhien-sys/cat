import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-20-vat.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * The Tết street and lantern photos are the channel's own (see photos/wages-2026-12-15/CREDITS.md)
 * and the Saigon photos are CC0 (photos/ai-2026-12-13 and photos/fuel-2026-12-17, see their
 * CREDITS.md), so none shows a credit line. saigon-blue-hour.jpg is CC BY 2.0 and needs a credit,
 * so it is not used here.
 */
const M = {
  hangMa: { src: "photos/wages-2026-12-15/hang-ma-street.jpg", credit: "", focus: "58% 62%" },
  lanterns: { src: "photos/wages-2026-12-15/lantern-shop.jpg", credit: "", focus: "46% 72%" },
  liXi: { src: "photos/wages-2026-12-15/li-xi.jpg", credit: "" },
  saigon: { src: "photos/ai-2026-12-13/hcmc-saigon.jpg", credit: "" },
  motorbikes: { src: "photos/fuel-2026-12-17/saigon-motorbikes.jpg", credit: "" },
} satisfies Record<string, Shot>;

/**
 * The opening, written to be calm rather than loud: a sharp photo of a Tết lantern street on the top half
 * that drifts in slowly, a sentence-case headline that builds line by line with one word in gold,
 * and a shop receipt printed at 8% VAT whose tax row gets marked as the narrator says "eight
 * percent", then corrected in red pen to 10% as he says "back to ten". No shake, no boom: a tick per line and a
 * chime on the correction. Earlier hooks: flashcuts (Dec 15), truefalse and moment (Dec 16),
 * versus and counter (Dec 17), question and calendar (Dec 18), scale (Dec 20 gold).
 */
export const vatHookOptions = {
  receipt: {
    style: "receipt",
    seconds: T.intro.cues.s4 + 0.9,
    shots: [{ src: M.lanterns.src, focus: M.lanterns.focus }],
    kicker: "THUẾ VAT · CÒN 12 NGÀY",
    lines: [
      // Already in place on the first frame, so the opening frame reads as a cover.
      { text: "Sắm Tết sau 1/1,", at: -0.5 },
      { text: "hóa đơn có thể", at: T.intro.cues.s1 },
      { text: "**đắt hơn**.", at: T.intro.cues.s1 + 0.35 },
    ],
    english: [
      { text: "Shopping for Tết in January?", at: -0.3 },
      { text: "Your bill could cost more.", at: T.intro.cues.s1 },
      { text: "VAT today: 8%.", at: T.intro.cues.s2 },
      { text: "From January 1: back to 10%?", at: T.intro.cues.s3 },
    ],
    receipt: {
      // On screen from the first frame: the bill the narrator talks about, already printed at 8%.
      at: -1.2,
      title: "HÓA ĐƠN",
      tag: "Ví dụ",
      rows: [
        { label: "Tiền hàng", value: "2.000.000" },
        { label: "Thuế VAT 8%", value: "160.000", fixLabel: "10%", fixValue: "200.000", markAt: T.intro.cues.eight - 0.2 },
        { label: "Tổng cộng", value: "2.160.000", fixValue: "2.200.000", total: true },
      ],
      fix: { at: T.intro.cues.ten - 0.25, note: "+40.000đ" },
    },
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * VAT may go back to 10% on 1 January 2027, 20 December 2026.
 * National Assembly Resolution 204/2025/QH15 cut VAT from 10% to 8% for most goods and services
 * taxed at 10% from 1 July 2025 to 31 December 2026. As of 20 December no document extends it;
 * Government Resolution 353/NQ-CP (6 November 2026) asked the Ministry of Finance to study what to
 * do with the tax policies that expire on 1 January 2027. Unless they are extended, the rate goes
 * back to 10%. Worked example: 2,000,000 dong of goods before tax costs 2,160,000 with 8% VAT and
 * 2,200,000 with 10%: 40,000 dong (1.85%) more. Tết 2027 falls on 6 February, so most Tết
 * shopping happens in January.
 */
export const vat20261220: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Tax & prices",
  date: "December 20, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/vat-2026-12-20-voice.wav",
  music: "audio/vat-2026-12-20-music.wav",
  musicVolume: 0.1,
  tickers: [
    "VAT on most goods and services: 8% until December 31, 2026",
    "From January 1, 2027: back to 10% unless the cut is extended",
    "The Finance Ministry is studying the expiring tax policies",
    "Tết 2027 falls on February 6",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: vatHookOptions.receipt,
      category: "TAX",
      location: "VAT",
      headline: "VAT may go back to 10% on January 1",
      visual: {
        type: "title",
        kicker: "VAT · FROM JAN 1, 2027",
        title: "8% → 10%?",
        subtitle: "Unless the cut is extended",
      },
      photos: [{ ...M.hangMa, mode: "backdrop", dim: 0.62, zoom: "out" }],
      english:
        "Shopping for Tết in January? Your **bill** could cost more. Right now, VAT on most goods is 8%. From January 1, it's set to go back to 10%, unless the government **extends** the **tax cut**.",
      vietnamese:
        "Sắm Tết vào tháng 1? **Hóa đơn** của bạn có thể đắt hơn. Hiện thuế VAT với phần lớn hàng hóa là 8%. Từ ngày 1/1, mức này dự kiến trở lại 10%, trừ khi Chính phủ **gia hạn** việc **giảm thuế**.",
      vocab: [
        { word: "Bill", pos: "n", ipa: "/bɪl/", meaning: "hóa đơn" },
        { word: "Extend", pos: "v", ipa: "/ɪkˈstend/", meaning: "gia hạn, kéo dài" },
        { word: "Tax cut", pos: "n", ipa: "/ˈtæks kʌt/", meaning: "việc giảm thuế" },
      ],
    },
    {
      type: "news",
      seconds: T.why.seconds,
      voice: T.why.voice,
      category: "TAX",
      location: "VAT CUT",
      headline: "The 8% VAT rate ends on December 31",
      visual: {
        type: "timeline",
        kicker: "VAT ON MOST GOODS",
        title: "HOW WE GOT HERE",
        items: [
          { year: "JUL 2025", label: "10% → 8%", note: "Cut starts", icon: "trendingDown", at: T.why.cues.s1 + 0.4 },
          { year: "DEC 31, 2026", label: "Cut expires", note: "In 11 days", icon: "clock", at: T.why.cues.s2 + 0.3 },
          { year: "JAN 1, 2027", label: "10%?", note: "No decision yet", icon: "question", at: T.why.cues.decision },
        ],
      },
      photos: [
        { ...M.saigon, until: T.why.cues.s1 + 0.3, pan: 40 },
        { ...M.saigon, mode: "backdrop", at: T.why.cues.s1 + 0.3, dim: 0.78, zoom: "out" },
      ],
      english:
        "In July 2025, Vietnam **cut** VAT from 10% to 8% to help shoppers and businesses. That cut **expires** on December 31. The Finance Ministry is studying the next step, but there's no **decision** yet.",
      vietnamese:
        "Tháng 7/2025, Việt Nam **giảm** thuế VAT từ 10% xuống 8% để hỗ trợ người mua và doanh nghiệp. Mức giảm này **hết hạn** vào ngày 31/12. Bộ Tài chính đang nghiên cứu bước tiếp theo, nhưng chưa có **quyết định**.",
      vocab: [
        { word: "Cut", pos: "v", ipa: "/kʌt/", meaning: "cắt giảm" },
        { word: "Expire", pos: "v", ipa: "/ɪkˈspaɪər/", meaning: "hết hạn" },
        { word: "Decision", pos: "n", ipa: "/dɪˈsɪʒn/", meaning: "quyết định" },
      ],
    },
    {
      type: "news",
      seconds: T.you.seconds,
      voice: T.you.voice,
      category: "TAX",
      location: "YOUR MONEY",
      headline: "What 10% VAT means for your Tết shopping",
      visual: {
        type: "chain",
        kicker: "IF VAT GOES BACK TO 10%",
        title: "WHAT IT MEANS FOR YOU",
        items: [
          { label: "VAT: +2 percentage points", direction: "up", at: T.you.cues.s1 + 0.4 },
          { label: "Bill on 2M dong: +40,000 dong", direction: "up", at: T.you.cues.s2 + 1.0 },
          { label: "Big buys before Jan 1: ~2% less", direction: "down", at: T.you.cues.save + 0.5 },
        ],
      },
      photos: [
        { ...M.hangMa, until: T.you.cues.s1 + 0.3, pan: -40 },
        { ...M.hangMa, mode: "backdrop", at: T.you.cues.s1 + 0.3, dim: 0.78, zoom: "out" },
      ],
      english:
        "10% instead of 8% is two **percentage points** more. On 2 million dong of shopping before tax, you'd pay 40,000 dong more. Planning a big **purchase**? Buying before January 1 could **save** you almost 2%.",
      vietnamese:
        "10% thay vì 8% là tăng hai **điểm phần trăm**. Mua 2 triệu đồng hàng (giá chưa thuế), bạn trả thêm 40.000 đồng. Định **mua** món đồ lớn? Mua trước ngày 1/1 có thể giúp bạn **tiết kiệm** gần 2%.",
      vocab: [
        { word: "Percentage point", pos: "n", ipa: "/pərˈsentɪdʒ pɔɪnt/", meaning: "điểm phần trăm" },
        { word: "Purchase", pos: "n", ipa: "/ˈpɜːrtʃəs/", meaning: "món hàng mua, việc mua" },
        { word: "Save", pos: "v", ipa: "/seɪv/", meaning: "tiết kiệm" },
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
          word: "Cut",
          pos: "v",
          ipa: "/kʌt/",
          meaning: "cắt giảm",
          example: "Vietnam **cut** VAT from 10% to 8%.",
          image: M.motorbikes.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Expire",
          pos: "v",
          ipa: "/ɪkˈspaɪər/",
          meaning: "hết hạn",
          example: "The tax cut **expires** on December 31.",
          image: M.saigon.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Percentage point",
          pos: "n",
          ipa: "/pərˈsentɪdʒ pɔɪnt/",
          meaning: "điểm phần trăm",
          example: "10% is two **percentage points** more than 8%.",
          image: M.lanterns.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Purchase",
          pos: "n",
          ipa: "/ˈpɜːrtʃəs/",
          meaning: "món hàng mua, việc mua",
          example: "A fridge is a big **purchase**.",
          image: M.hangMa.src,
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
      category: "TAX",
      location: "YOUR VIEW",
      headline: "Big shopping before January 1?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "BUY BEFORE JAN 1?", subtitle: "Tell us in the comments" },
      art: { icon: "basket", satellites: ["percent", "wallet", "clock"] },
      photos: [{ ...M.liXi, mode: "backdrop", dim: 0.62, zoom: "out" }],
      lines: [
        { text: "Will you do your big **shopping** before **January 1**?", size: "md", at: T.card.cues.question },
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
