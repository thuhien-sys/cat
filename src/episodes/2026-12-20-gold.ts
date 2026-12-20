import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-20-gold.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * The gold and dollar photos are CC0 (see photos/fed-2026-12-16/CREDITS.md); the lì xì and Tết
 * street photos are the channel's own. None of them shows a credit line.
 */
const M = {
  gold: { src: "photos/fed-2026-12-16/gold.jpg", credit: "" },
  goldDollars: { src: "photos/fed-2026-12-16/gold-dollars.jpg", credit: "", focus: "48% 50%" },
  dollarPile: { src: "photos/fed-2026-12-16/dollar-pile.jpg", credit: "" },
  dollars: { src: "photos/fed-2026-12-16/dollars.jpg", credit: "" },
  liXi: { src: "photos/wages-2026-12-15/li-xi.jpg", credit: "" },
  hangMa: { src: "photos/wages-2026-12-15/hang-ma-street.jpg", credit: "" },
} satisfies Record<string, Shot>;

const shot = ({ src, focus }: Shot) => ({ src, focus });

/**
 * The opening: a balance with the same gold bars on both pans. The SJC tag fills in as the
 * narrator says "one hundred thirty five", the world tag as he says "one hundred fifteen", and on
 * "That's a gap" the beam drops to the SJC side and "GẦN 20 TRIỆU" slams in above it. Earlier
 * hooks: flashcuts (Dec 15), truefalse and moment (Dec 16), versus and counter (Dec 17), question
 * and calendar (Dec 18).
 */
export const goldHookOptions = {
  scale: {
    style: "scale",
    seconds: T.intro.cues.s3 + 1.2,
    shots: [shot(M.gold), shot(M.goldDollars), shot(M.dollarPile)],
    left: { label: "THẾ GIỚI", value: "115,7 triệu", note: "quy đổi · 1 lượng", at: T.intro.cues.world },
    right: { label: "SJC", value: "135,5 triệu", note: "giá bán · 1 lượng", at: T.intro.cues.sjc },
    tiltAt: T.intro.cues.s3,
    badge: { kicker: "CHÊNH LỆCH", text: "GẦN 20 TRIỆU", at: T.intro.cues.s3 + 0.4 },
    lines: [
      { text: "Cùng 1 lượng vàng, **2 cái giá**", english: "Same gold, two very different prices", at: 0.2 },
      { text: "Vàng **SJC** ở Việt Nam…", english: "SJC gold in Vietnam…", at: T.intro.cues.s1 },
      { text: "…và theo **giá thế giới**", english: "…and at the world price", at: T.intro.cues.s2 },
      { text: "Chênh **gần 20 triệu!**", english: "A gap of almost 20 million dong!", at: T.intro.cues.s3 },
    ],
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * SJC gold against world gold, 20 December 2026 (a Sunday; prices as of the morning).
 * SJC gold bars: 131.5 million dong a tael to buy, 135.5 million to sell, unchanged (after a brief
 * rise to 132–136 million on 18 December). World gold ended the week near $3,657 an ounce (Kitco
 * survey of 18 Dec: $3,652, down 2% on the week, after failing to hold $3,700), its second weekly
 * fall; the US dollar index is at a 21-month high, about 106.4, and central banks have been
 * raising rates. Converted at Vietcombank's 26,250 dong selling rate, $3,657 an ounce is about
 * 115.7 million dong a tael (1 tael = 37.5 g = 1.2057 oz), so SJC is almost 20 million dong
 * dearer (Viettimes: 19.7 million), up from about 18 million a week earlier. Gold rings fell up
 * to 4 million dong a tael over the week (Người Quan Sát, week of 14–19 Dec).
 */
export const gold20261220: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Gold & prices",
  date: "December 20, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/gold-2026-12-20-voice.wav",
  music: "audio/gold-2026-12-20-music.wav",
  musicVolume: 0.1,
  tickers: [
    "SJC gold bars: 131.5–135.5 million dong a tael, unchanged",
    "World gold ended the week near $3,657 an ounce",
    "SJC is almost 20 million dong a tael above the world price",
    "US dollar index at a 21-month high",
    "Gold rings fell up to 4 million dong a tael this week",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: goldHookOptions.scale,
      category: "GOLD",
      location: "GOLD PRICES",
      headline: "SJC gold costs almost 20 million more than world gold",
      visual: {
        type: "board",
        kicker: "1 TAEL OF GOLD · DEC 20",
        title: "TWO PRICES",
        rows: [
          { label: "SJC gold bar", note: "Selling price", icon: "coins", value: "135.5M" },
          { label: "World price", note: "Converted to dong", icon: "globe", value: "115.7M" },
          { label: "Gap", note: "Per tael", icon: "scale", value: "~20M", direction: "up" },
        ],
      },
      photos: [{ ...M.gold, mode: "backdrop", dim: 0.7, zoom: "out" }],
      english:
        "Same gold, two very different prices. In Vietnam, a **tael** of SJC gold sells for 135.5 million dong. At the world price, it's **worth** about 115.7 million. That's a **gap** of almost 20 million dong! Here's why.",
      vietnamese:
        "Cùng là vàng, nhưng hai mức giá rất khác nhau. Ở Việt Nam, một **lượng** vàng SJC bán ra 135,5 triệu đồng. Theo giá thế giới, lượng vàng đó chỉ **đáng giá** khoảng 115,7 triệu. **Chênh lệch** gần 20 triệu đồng! Vì sao vậy?",
      vocab: [
        { word: "Tael", pos: "n", ipa: "/teɪl/", meaning: "lượng (vàng)" },
        { word: "Worth", pos: "adj", ipa: "/wɜːrθ/", meaning: "đáng giá, có giá trị" },
        { word: "Gap", pos: "n", ipa: "/ɡæp/", meaning: "khoảng chênh lệch" },
      ],
    },
    {
      type: "news",
      seconds: T.world.seconds,
      voice: T.world.voice,
      category: "GOLD",
      location: "WORLD GOLD",
      headline: "World gold falls for a second week",
      visual: {
        type: "board",
        kicker: "WORLD MARKET · WEEK TO DEC 18",
        title: "GOLD SLIPS",
        rows: [
          { label: "Gold", note: "Per ounce, week's close", icon: "coins", value: "$3,657", direction: "down", at: T.world.cues.ended + 0.4 },
          { label: "US dollar index", note: "21-month high", icon: "banknote", value: "~106.4", direction: "up", at: T.world.cues.s2 + 0.8 },
          { label: "Interest rates", note: "Central banks", icon: "landmark", value: "Rising", direction: "up", at: T.world.cues.banks + 0.4 },
        ],
      },
      photos: [
        { ...M.goldDollars, until: T.world.cues.s1, pan: 40 },
        { ...M.goldDollars, mode: "backdrop", at: T.world.cues.s1, dim: 0.78, zoom: "out" },
      ],
      english:
        "First, world gold fell for a second week. It **slipped** below $3,700, and ended near $3,657 an **ounce**. Why? The dollar is at a 21-month high, and **central banks** are raising interest rates.",
      vietnamese:
        "Trước hết, vàng thế giới giảm tuần thứ hai liên tiếp. Giá **trượt** xuống dưới 3.700 USD và chốt tuần quanh 3.657 USD mỗi **ounce**. Vì sao? Đồng USD đang ở mức cao nhất 21 tháng, và các **ngân hàng trung ương** đang tăng lãi suất.",
      vocab: [
        { word: "Slip", pos: "v", ipa: "/slɪp/", meaning: "trượt, giảm nhẹ" },
        { word: "Ounce", pos: "n", ipa: "/aʊns/", meaning: "ounce (≈ 31,1 gam)" },
        { word: "Central bank", pos: "n", ipa: "/ˌsentrəl ˈbæŋk/", meaning: "ngân hàng trung ương" },
      ],
    },
    {
      type: "news",
      seconds: T.sjc.seconds,
      voice: T.sjc.voice,
      category: "GOLD",
      location: "SJC GOLD",
      headline: "Gold bars in Vietnam barely move",
      visual: {
        type: "board",
        kicker: "SJC GOLD BARS · DEC 20",
        title: "NO CHANGE",
        rows: [
          { label: "Buy price", note: "Shops buy from you", icon: "handCoins", value: "131.5M", at: T.sjc.cues.s1 + 0.6 },
          { label: "Sell price", note: "You pay", icon: "wallet", value: "135.5M", at: T.sjc.cues.sell + 0.4 },
          { label: "Gap vs. world", note: "A week ago: ~18M", icon: "scale", value: "~20M", direction: "up", at: T.sjc.cues.now + 0.3 },
        ],
      },
      photos: [
        { ...M.gold, until: T.sjc.cues.s1 + 0.3, pan: -40 },
        { ...M.gold, mode: "backdrop", at: T.sjc.cues.s1 + 0.3, dim: 0.78, zoom: "out" },
      ],
      english:
        "But in Vietnam, **gold bars** **barely** moved. SJC stayed at 131.5 million dong to buy, and 135.5 million to sell. So the gap **widened**, from about 18 million a week ago to almost 20 million.",
      vietnamese:
        "Nhưng ở Việt Nam, **vàng miếng** **hầu như không** đổi. SJC đứng ở 131,5 triệu đồng mua vào và 135,5 triệu bán ra. Vì vậy khoảng chênh **nới rộng**, từ khoảng 18 triệu tuần trước lên gần 20 triệu.",
      vocab: [
        { word: "Gold bar", pos: "n", ipa: "/ˈɡoʊld bɑːr/", meaning: "vàng miếng" },
        { word: "Barely", pos: "adv", ipa: "/ˈberli/", meaning: "hầu như không" },
        { word: "Widen", pos: "v", ipa: "/ˈwaɪdn/", meaning: "nới rộng" },
      ],
    },
    {
      type: "news",
      seconds: T.you.seconds,
      voice: T.you.voice,
      category: "GOLD",
      location: "YOUR MONEY",
      headline: "Before you buy gold for Tết",
      visual: {
        type: "points",
        label: "BEFORE YOU BUY",
        points: [
          "Spread: shops buy back 4M below their selling price",
          "If the gap narrows, SJC can fall even if world gold doesn't",
          "Before Tết, check both prices",
        ],
        icons: ["handCoins", "trendingDown", "search"],
        pointsAt: [T.you.cues.s1 + 0.6, T.you.cues.s3 + 0.5, T.you.cues.s4 + 0.4],
      },
      photos: [
        { ...M.liXi, until: T.you.cues.s1 + 0.3, pan: 40 },
        { ...M.liXi, mode: "backdrop", at: T.you.cues.s1 + 0.3, dim: 0.78, zoom: "out" },
      ],
      english:
        "What does this mean for you? First, the **spread**: shops buy gold back 4 million dong cheaper than they sell it. Buy today, sell today, and you lose 4 million. Second, if the gap **narrows**, SJC could fall, even if world gold doesn't. So before you buy gold for Tết, **check** both numbers.",
      vietnamese:
        "Điều này có ý nghĩa gì với bạn? Thứ nhất là **chênh lệch mua – bán**: tiệm vàng mua lại thấp hơn giá bán 4 triệu đồng. Mua hôm nay, bán ngay là lỗ 4 triệu. Thứ hai, nếu khoảng chênh **thu hẹp**, giá SJC có thể giảm dù vàng thế giới không giảm. Vì vậy trước khi mua vàng dịp Tết, hãy **kiểm tra** cả hai con số.",
      vocab: [
        { word: "Spread", pos: "n", ipa: "/spred/", meaning: "chênh lệch giá mua – bán" },
        { word: "Narrow", pos: "v", ipa: "/ˈnæroʊ/", meaning: "thu hẹp" },
        { word: "Check", pos: "v", ipa: "/tʃek/", meaning: "kiểm tra" },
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
          word: "Gap",
          pos: "n",
          ipa: "/ɡæp/",
          meaning: "khoảng chênh lệch",
          example: "SJC gold is almost 20 million dong above the world price: a big **gap**.",
          image: M.gold.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Ounce",
          pos: "n",
          ipa: "/aʊns/",
          meaning: "ounce (≈ 31,1 gam)",
          example: "World gold is near $3,657 an **ounce**.",
          image: M.goldDollars.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Widen",
          pos: "v",
          ipa: "/ˈwaɪdn/",
          meaning: "nới rộng",
          example: "The gap **widened** this week.",
          image: M.dollarPile.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Spread",
          pos: "n",
          ipa: "/spred/",
          meaning: "chênh lệch giá mua – bán",
          example: "The **spread** on SJC gold is 4 million dong.",
          image: M.liXi.src,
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
      category: "GOLD",
      location: "YOUR VIEW",
      headline: "Buy gold now, or wait?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "BUY NOW OR WAIT?", subtitle: "Tell us in the comments" },
      art: { icon: "coins", satellites: ["gem", "piggyBank", "clock"] },
      photos: [{ ...M.hangMa, mode: "backdrop", dim: 0.62, zoom: "out" }],
      lines: [
        { text: "Would you buy **gold** now, or **wait**?", size: "md", at: T.card.cues.question },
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
