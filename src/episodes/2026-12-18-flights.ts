import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-18-flights.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * The plane-wing photo is CC0 (see photos/flights-2026-12-18/CREDITS.md); the Tết street,
 * lantern, chrysanthemum and lì xì photos are the channel's own; the motorbikes are CC0. None
 * of them shows a credit line.
 */
const M = {
  wing: { src: "photos/flights-2026-12-18/plane-wing.jpg", credit: "", focus: "50% 40%" },
  hangMa: { src: "photos/wages-2026-12-15/hang-ma-street.jpg", credit: "" },
  lanterns: { src: "photos/wages-2026-12-15/lantern-shop.jpg", credit: "" },
  flowers: { src: "photos/wages-2026-12-15/chrysanthemum-farm.jpg", credit: "" },
  liXi: { src: "photos/wages-2026-12-15/li-xi.jpg", credit: "" },
  motorbikes: { src: "photos/fuel-2026-12-17/saigon-motorbikes.jpg", credit: "" },
} satisfies Record<string, Shot>;

const shot = ({ src, focus }: Shot) => ({ src, focus });

/**
 * The opening, as the user chose from three mock-ups: a tear-off calendar rips from December 11
 * to today in the first second, counting down to Tết (6 February 2027); the caption asks "still no ticket?"; then a
 * plane ticket slides up, its price lands on "over twelve point seven" and "HƠN 1 THÁNG LƯƠNG"
 * is stamped on it as the narrator says "That's more than a month's average pay". Earlier hooks:
 * flashcuts (Dec 15), truefalse and moment (Dec 16), versus and counter (Dec 17), question
 * (Dec 18 morning).
 */
export const flightsHookOptions = {
  calendar: {
    style: "calendar",
    seconds: T.intro.cues.s3 + 1.0,
    shots: [shot(M.lanterns), shot(M.wing), shot(M.hangMa)],
    date: "2026-12-18",
    tear: 7,
    countdown: { to: "2027-02-06", note: "Còn {n} ngày nữa là Tết" },
    lines: [
      { text: "Còn **50 ngày** nữa là Tết…", english: "50 days to Tết…", at: 0.7 },
      { text: "…và bạn vẫn **chưa có vé?**", english: "Still no ticket home?", at: T.intro.cues.s1 },
      { text: "Vé về quê **đắt cỡ nào?**", english: "How much is a flight home?", at: T.intro.cues.s2 },
    ],
    ticket: {
      at: T.intro.cues.s2,
      title: "VÉ MÁY BAY · TẾT 2027",
      from: { code: "SGN", name: "TP.HCM" },
      to: { code: "VII", name: "Vinh" },
      label: "Khứ hồi · bay ngày 4/2/2027",
      pricePrefix: "hơn",
      price: "12,7 triệu",
      priceAt: T.intro.cues.price,
      stamp: { text: "HƠN 1 THÁNG LƯƠNG", at: T.intro.cues.s3 },
      footnote: "Thu nhập bình quân quý 3/2026: 9,2 triệu đồng/tháng",
    },
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * Tết 2027 plane tickets, 18 December 2026. Tết (the first day of the Year of the Goat) falls on
 * Saturday 6 February 2027, 50 days on. CafeF (18 Dec): for the Tết period (21 Jan–20 Feb 2027)
 * airlines plan over 41,000 flights and nearly 9 million seats, 21% more than the year before;
 * Vietnam Airlines' Ho Chi Minh City–Vinh fare on 4 Feb 2027 is about 5.8 million dong one way
 * and over 12.7 million round trip; on some flights economy is sold out and passengers have to
 * buy business class at about twice the price. Thanh Niên (4 Dec): some Vietjet HCMC–Vinh
 * flights sold out for 1–3 Feb. Remaining peak-day seats are mostly late at night or early in
 * the morning (Báo Văn hóa, VTV). GSO: average monthly income of workers in Q3 2026 was 9.2
 * million dong.
 */
export const flights20261218: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Travel & prices",
  date: "December 18, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/flights-2026-12-18-voice.wav",
  music: "audio/flights-2026-12-18-music.wav",
  musicVolume: 0.1,
  tickers: [
    "Tết 2027 falls on Saturday, February 6",
    "HCMC–Vinh, Feb 4: about 5.8 million dong one way in economy",
    "Over 41,000 flights and nearly 9 million seats this Tết, up 21%",
    "Some flights: economy sold out, business class about twice the price",
    "Average monthly pay in Q3 2026: 9.2 million dong",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: flightsHookOptions.calendar,
      category: "TRAVEL",
      location: "TẾT FLIGHTS",
      headline: "A flight home for Tết costs more than a month's pay",
      visual: {
        type: "board",
        kicker: "HCMC ⇄ VINH · FEB 4",
        title: "TẾT FARES",
        rows: [
          { label: "One way", note: "Economy, per person", icon: "plane", value: "5.8M" },
          { label: "Round trip", note: "Per person", icon: "arrows", value: "12.7M+", direction: "up" },
          { label: "Average monthly pay", note: "Vietnam, Q3 2026", icon: "wallet", value: "9.2M" },
        ],
      },
      photos: [{ ...M.wing, mode: "backdrop", dim: 0.6, zoom: "out" }],
      english:
        "50 days to Tết. Still no **ticket** home? On a **peak** day, a **round trip** from Ho Chi Minh City to Vinh now costs over 12.7 million dong. That's more than a month's average pay. Here's what's going on.",
      vietnamese:
        "Còn 50 ngày nữa là Tết. Bạn vẫn chưa có **vé** về quê? Vào **ngày cao điểm**, vé **khứ hồi** từ TP.HCM đi Vinh đã hơn 12,7 triệu đồng, cao hơn cả một tháng thu nhập bình quân. Cùng xem chuyện gì đang xảy ra.",
      vocab: [
        { word: "Ticket", pos: "n", ipa: "/ˈtɪkɪt/", meaning: "vé" },
        { word: "Peak", pos: "adj", ipa: "/piːk/", meaning: "cao điểm" },
        { word: "Round trip", pos: "n", ipa: "/ˌraʊnd ˈtrɪp/", meaning: "chuyến khứ hồi" },
      ],
    },
    {
      type: "news",
      seconds: T.sold.seconds,
      voice: T.sold.voice,
      category: "TRAVEL",
      location: "SOLD OUT",
      headline: "Peak-day flights are selling out",
      visual: {
        type: "points",
        label: "ON PEAK DAYS",
        points: [
          "Many flights: already sold out",
          "No economy seats? Business class, about 2x the price",
          "Seats left: late at night or early morning",
        ],
        icons: ["alert", "creditCard", "clock"],
        pointsAt: [T.sold.cues.s0 + 0.8, T.sold.cues.biz, T.sold.cues.s2 + 0.6],
      },
      photos: [
        { ...M.hangMa, until: T.sold.cues.s0 + 0.6, pan: 40 },
        { ...M.hangMa, mode: "backdrop", at: T.sold.cues.s0 + 0.6, dim: 0.78, zoom: "out" },
      ],
      english:
        "Many flights on peak days are already **sold out**. On some, **economy** seats are gone, so travelers have to buy **business class**, at about twice the price. The seats still left are mostly on late-night and early-morning flights.",
      vietnamese:
        "Nhiều chuyến bay ngày cao điểm đã **hết vé**. Có chuyến hết ghế **hạng phổ thông**, hành khách phải mua **hạng thương gia** với giá gần gấp đôi. Ghế còn lại chủ yếu là các chuyến bay đêm và sáng sớm.",
      vocab: [
        { word: "Sold out", pos: "adj", ipa: "/ˌsoʊld ˈaʊt/", meaning: "hết vé, bán hết" },
        { word: "Economy", pos: "n", ipa: "/ɪˈkɑːnəmi/", meaning: "hạng phổ thông" },
        { word: "Business class", pos: "n", ipa: "/ˈbɪznəs klæs/", meaning: "hạng thương gia" },
      ],
    },
    {
      type: "news",
      seconds: T.why.seconds,
      voice: T.why.voice,
      category: "TRAVEL",
      location: "WHY SO EXPENSIVE?",
      headline: "More seats, but not enough",
      visual: {
        type: "board",
        kicker: "TẾT 2027 · JAN 21–FEB 20",
        title: "MORE FLIGHTS",
        rows: [
          { label: "Flights", note: "All airlines", icon: "plane", value: "41,000+", at: T.why.cues.s1 + 1.2 },
          { label: "Seats", note: "Nearly", icon: "users", value: "9 million", at: T.why.cues.seats + 0.6 },
          { label: "Vs. last Tết", note: "More seats", icon: "trendingUp", value: "+21%", direction: "up", at: T.why.cues.s2 + 0.4 },
        ],
      },
      photos: [
        { ...M.wing, until: T.why.cues.s1 + 0.8, pan: 40 },
        { ...M.wing, mode: "backdrop", at: T.why.cues.s1 + 0.8, until: T.why.cues.s3, dim: 0.78 },
        { ...M.hangMa, mode: "backdrop", at: T.why.cues.s3, dim: 0.78, pan: -40 },
      ],
      english:
        "Why so expensive? This Tết, **airlines** plan more than 41,000 flights, with nearly 9 million **seats**. That's 21% more than last year. But **supply** still can't keep up, because millions of people want to fly home on the same few days.",
      vietnamese:
        "Vì sao vé đắt? Dịp Tết này, các **hãng bay** dự kiến khai thác hơn 41.000 chuyến với gần 9 triệu **ghế**, tăng 21% so với năm trước. Nhưng **nguồn cung** vẫn không theo kịp, vì hàng triệu người cùng muốn bay về quê trong vài ngày giống nhau.",
      vocab: [
        { word: "Airline", pos: "n", ipa: "/ˈerlaɪn/", meaning: "hãng hàng không" },
        { word: "Seat", pos: "n", ipa: "/siːt/", meaning: "ghế ngồi" },
        { word: "Supply", pos: "n", ipa: "/səˈplaɪ/", meaning: "nguồn cung" },
      ],
    },
    {
      type: "news",
      seconds: T.tips.seconds,
      voice: T.tips.voice,
      category: "TRAVEL",
      location: "YOUR TRIP",
      headline: "How to get home for less",
      visual: {
        type: "points",
        label: "WHAT YOU CAN DO",
        points: ["Book soon: fares rise closer to Tết", "Fly before the peak, or take a night flight", "Think about the train or the bus"],
        icons: ["clock", "plane", "car"],
        pointsAt: [T.tips.cues.s1 + 0.4, T.tips.cues.s2 + 0.5, T.tips.cues.s3 + 0.3],
      },
      photos: [
        { ...M.lanterns, until: T.tips.cues.s1 + 0.2, pan: -40 },
        { ...M.lanterns, mode: "backdrop", at: T.tips.cues.s1 + 0.2, dim: 0.78, zoom: "out" },
      ],
      english:
        "So what can you do? **Book** soon, because **fares** usually rise as Tết gets closer. Be **flexible**: fly a few days before the peak, or take a night flight. Or think about the train or the bus.",
      vietnamese:
        "Vậy bạn có thể làm gì? Hãy **đặt vé** sớm, vì **giá vé** thường tăng khi Tết đến gần. Hãy **linh hoạt**: bay trước cao điểm vài ngày, hoặc chọn chuyến bay đêm. Hoặc cân nhắc đi tàu hay xe khách.",
      vocab: [
        { word: "Book", pos: "v", ipa: "/bʊk/", meaning: "đặt (vé, phòng)" },
        { word: "Fare", pos: "n", ipa: "/fer/", meaning: "giá vé" },
        { word: "Flexible", pos: "adj", ipa: "/ˈfleksəbl/", meaning: "linh hoạt" },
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
          word: "Round trip",
          pos: "n",
          ipa: "/ˌraʊnd ˈtrɪp/",
          meaning: "chuyến khứ hồi",
          example: "A **round trip** to Vinh costs over 12.7 million dong.",
          image: M.wing.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Sold out",
          pos: "adj",
          ipa: "/ˌsoʊld ˈaʊt/",
          meaning: "hết vé, bán hết",
          example: "Many flights on peak days are **sold out**.",
          image: M.hangMa.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Seat",
          pos: "n",
          ipa: "/siːt/",
          meaning: "ghế ngồi",
          example: "Airlines have nearly 9 million **seats** this Tết.",
          image: M.lanterns.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Flexible",
          pos: "adj",
          ipa: "/ˈfleksəbl/",
          meaning: "linh hoạt",
          example: "Be **flexible** with your travel dates.",
          image: M.flowers.src,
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
      category: "TRAVEL",
      location: "YOUR VIEW",
      headline: "How will you get home for Tết?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "HOW WILL YOU GO HOME?", subtitle: "Tell us in the comments" },
      art: { icon: "plane", satellites: ["car", "house", "heart"] },
      photos: [{ ...M.motorbikes, mode: "backdrop", dim: 0.62, zoom: "out" }],
      lines: [
        { text: "How are you getting home for **Tết** this year?", size: "md", at: T.card.cues.question },
        { text: "By **plane**, **train**, **bus**, or **motorbike**?", size: "md", at: T.card.cues.options },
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
