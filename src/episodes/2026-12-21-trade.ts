import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-21-trade.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * All CC0 (see photos/trade-2026-12-16/CREDITS.md and photos/fuel-2026-12-17/CREDITS.md), so none
 * shows a credit line. The data-centre photos in photos/ai-2026-12-13 are CC BY/BY-SA and are not
 * used: the opening draws its microchip instead.
 */
const M = {
  port: { src: "photos/trade-2026-12-16/port-aerial.jpg", credit: "", focus: "50% 50%" },
  containers: { src: "photos/trade-2026-12-16/containers.jpg", credit: "" },
  yard: { src: "photos/trade-2026-12-16/container-yard.jpg", credit: "" },
  miami: { src: "photos/trade-2026-12-16/miami-port.jpg", credit: "" },
  saigon: { src: "photos/ai-2026-12-13/hcmc-saigon.jpg", credit: "" },
  motorbikes: { src: "photos/fuel-2026-12-17/saigon-motorbikes.jpg", credit: "" },
} satisfies Record<string, Shot>;

/**
 * The opening: the frame split in two. On top, a container port and "XUẤT KHẨU · EXPORTS"; below,
 * a drawn AI chip and "NHẬP KHẨU · IMPORTS". Each value appears as it is read out; on "trade
 * deficit" the seam slides up because the bottom half is the bigger one, and a badge with the gap
 * lands on it. Calm like the receipt hook: no shake or boom, a fade to leave. Earlier hooks: flashcuts
 * (Dec 15), truefalse and moment (Dec 16), versus and counter (Dec 17), question and calendar
 * (Dec 18), scale and receipt (Dec 20).
 */
export const deficitHookOptions = {
  split: {
    style: "split",
    seconds: T.intro.cues.s4 + 0.25,
    shots: [{ src: M.port.src, focus: M.port.focus }],
    kicker: "XUẤT NHẬP KHẨU 2026",
    lines: [
      // Already in place on the first frame, so the opening frame reads as a cover.
      { text: "Kỷ lục xuất khẩu,", at: -0.5 },
      { text: "vẫn **nhập siêu**.", at: T.intro.cues.deficit - 0.2 },
    ],
    english: [
      { text: "Vietnam's biggest trade year ever.", at: -0.3 },
      { text: "It sold about $624 billion of goods…", at: T.intro.cues.s1 },
      { text: "…but bought even more.", at: T.intro.cues.s2 },
      { text: "A trade deficit of about $7 billion.", at: T.intro.cues.s3 },
    ],
    top: { label: "XUẤT KHẨU · EXPORTS", value: "624 tỷ USD", at: T.intro.cues.sold },
    bottom: { label: "NHẬP KHẨU · IMPORTS", value: "631 tỷ USD", at: T.intro.cues.bought },
    bigger: "bottom",
    shiftAt: T.intro.cues.deficit,
    // The gap itself: the headline already names it ("nhập siêu"), so the badge only gives the number.
    badge: { text: "−7 tỷ USD", at: T.intro.cues.deficit + 0.7 },
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * Vietnam's trade in 2026, as estimated by the Ministry of Industry and Trade on 21 December 2026.
 * Total trade about $1,255 billion, up 34.9% and a record; exports about $623–625 billion (up
 * 31.3%), imports about $630–632 billion (up about 38.7%), so a trade deficit of about $7 billion
 * (11 months: deficit $7.81 billion, against a surplus of $20.63 billion a year earlier).
 * Computers, electronics and components: exports about $204.4 billion (up 89.7%), imports about
 * $270.4 billion (up 79.4%); the ministry puts the import jump down largely to equipment for AI
 * and data centres. Commentators point to the need to raise domestic value added.
 */
export const trade20261221: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Trade",
  date: "December 21, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/trade-2026-12-21-voice.wav",
  music: "audio/trade-2026-12-21-music.wav",
  musicVolume: 0.1,
  tickers: [
    "Vietnam's trade in 2026: about $1,255 billion, a record",
    "Exports about $624 billion, imports about $631 billion",
    "Electronics exports up almost 90%",
    "Imports of chips and servers jump on AI and data centres",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: deficitHookOptions.split,
      category: "TRADE",
      location: "VIETNAM TRADE",
      headline: "Record trade, but a deficit",
      visual: {
        type: "title",
        kicker: "VIETNAM TRADE · 2026",
        title: "RECORD, YET A DEFICIT",
        subtitle: "Exports $624B · Imports $631B",
      },
      photos: [{ ...M.containers, mode: "backdrop", dim: 0.62, zoom: "out" }],
      english:
        "Vietnam just had its biggest trade year ever. It sold about $624 billion of goods, but bought even more: about $631 billion. That's a **trade deficit** of about $7 billion. Last year, it had a **surplus**.",
      vietnamese:
        "Việt Nam vừa có năm thương mại lớn nhất từ trước đến nay. Xuất khẩu khoảng 624 tỷ USD, nhưng nhập khẩu còn nhiều hơn: khoảng 631 tỷ USD. Tức là **nhập siêu** khoảng 7 tỷ USD. Năm ngoái, Việt Nam còn **xuất siêu**.",
      vocab: [
        { word: "Trade deficit", pos: "n", ipa: "/ˈtreɪd ˌdefɪsɪt/", meaning: "nhập siêu, thâm hụt thương mại" },
        { word: "Surplus", pos: "n", ipa: "/ˈsɜːrpləs/", meaning: "thặng dư (xuất siêu)" },
        { word: "Record", pos: "n", ipa: "/ˈrekərd/", meaning: "kỷ lục" },
      ],
    },
    {
      type: "news",
      seconds: T.why.seconds,
      voice: T.why.voice,
      category: "TRADE",
      location: "ELECTRONICS",
      headline: "Electronics drive exports and imports",
      visual: {
        type: "versus",
        kicker: "ELECTRONICS · 2026",
        left: { name: "EXPORTS $204B", note: "Phones, PCs · +90%", color: "#1f8a4c", icon: "smartphone" },
        right: { name: "IMPORTS $270B", note: "Chips, servers · +79%", color: "#d0202e", icon: "cpu" },
      },
      photos: [
        { ...M.yard, until: T.why.cues.s1 + 0.3, pan: 40 },
        { ...M.yard, mode: "backdrop", at: T.why.cues.s1 + 0.3, dim: 0.78, zoom: "out" },
      ],
      english:
        "The answer is **electronics**. Vietnam **exported** about $204 billion of computers, phones and parts, up almost 90%. But it **imported** about $270 billion, much of it chips and servers for AI and data centers.",
      vietnamese:
        "Câu trả lời là hàng **điện tử**. Việt Nam **xuất khẩu** khoảng 204 tỷ USD máy tính, điện thoại và linh kiện, tăng gần 90%. Nhưng lại **nhập khẩu** khoảng 270 tỷ USD, phần lớn là chip và máy chủ cho AI và trung tâm dữ liệu.",
      vocab: [
        { word: "Electronics", pos: "n", ipa: "/ɪˌlekˈtrɑːnɪks/", meaning: "hàng điện tử" },
        { word: "Export", pos: "v", ipa: "/ɪkˈspɔːrt/", meaning: "xuất khẩu" },
        { word: "Import", pos: "v", ipa: "/ɪmˈpɔːrt/", meaning: "nhập khẩu" },
      ],
    },
    {
      type: "news",
      seconds: T.you.seconds,
      voice: T.you.voice,
      category: "TRADE",
      location: "MADE IN VIETNAM",
      headline: "What really counts: value added",
      visual: {
        type: "flow",
        kicker: "MADE IN VIETNAM",
        title: "WHERE THE VALUE IS",
        nodes: [
          { label: "Components", note: "Often from abroad", icon: "cpu", at: T.you.cues.s1 + 0.4 },
          { label: "Made here", note: "Value added", icon: "factory", at: T.you.cues.s3 + 0.4 },
          { label: "Exports", note: "Phones, laptops", icon: "ship", at: T.you.cues.s2 + 0.3 },
        ],
        arrows: ["imported", "exported"],
      },
      photos: [
        { ...M.saigon, until: T.you.cues.s1 + 0.3, pan: -40 },
        { ...M.saigon, mode: "backdrop", at: T.you.cues.s1 + 0.3, dim: 0.78, zoom: "out" },
      ],
      english:
        "Many phones and laptops made in Vietnam use **components** from abroad. So big exports don't always mean big **income**. What counts is the **value added** here: design, parts and skilled jobs.",
      vietnamese:
        "Nhiều điện thoại, laptop sản xuất tại Việt Nam dùng **linh kiện** nhập từ nước ngoài. Vì vậy xuất khẩu lớn chưa chắc **thu nhập** lớn. Điều quan trọng là **giá trị gia tăng** tạo ra ở đây: thiết kế, linh kiện và việc làm có tay nghề.",
      vocab: [
        { word: "Component", pos: "n", ipa: "/kəmˈpoʊnənt/", meaning: "linh kiện" },
        { word: "Income", pos: "n", ipa: "/ˈɪnkʌm/", meaning: "thu nhập" },
        { word: "Value added", pos: "n", ipa: "/ˌvæljuː ˈædɪd/", meaning: "giá trị gia tăng" },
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
          word: "Trade deficit",
          pos: "n",
          ipa: "/ˈtreɪd ˌdefɪsɪt/",
          meaning: "nhập siêu, thâm hụt thương mại",
          example: "Vietnam bought more than it sold: a **trade deficit**.",
          image: M.port.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Export",
          pos: "v",
          ipa: "/ɪkˈspɔːrt/",
          meaning: "xuất khẩu",
          example: "Vietnam **exports** phones and computers.",
          image: M.containers.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Component",
          pos: "n",
          ipa: "/kəmˈpoʊnənt/",
          meaning: "linh kiện",
          example: "Chips are key **components** in every phone.",
          image: M.yard.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Value added",
          pos: "n",
          ipa: "/ˌvæljuː ˈædɪd/",
          meaning: "giá trị gia tăng",
          example: "More **value added** means better jobs.",
          image: M.saigon.src,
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
      headline: "Made in Vietnam, in your hands",
      visual: { type: "title", kicker: "YOUR VIEW", title: "MADE IN VIETNAM?", subtitle: "Tell us in the comments" },
      art: { icon: "smartphone", satellites: ["cpu", "ship", "factory"] },
      photos: [{ ...M.motorbikes, mode: "backdrop", dim: 0.62, zoom: "out" }],
      lines: [
        { text: "Which product **made in Vietnam** do you use every day?", size: "md", at: T.card.cues.question },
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
