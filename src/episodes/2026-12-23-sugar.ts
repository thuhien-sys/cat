import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-23-sugar.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * The Tết photos are the channel's own (photos/wages-2026-12-15); the Saigon photos are CC0
 * (photos/ai-2026-12-13/hcmc-saigon.jpg, photos/fuel-2026-12-17/saigon-motorbikes.jpg). None
 * shows a credit line. The drink in the opening is drawn: no brand, no logo.
 */
const M = {
  hangMa: { src: "photos/wages-2026-12-15/hang-ma-street.jpg", credit: "" },
  lanterns: { src: "photos/wages-2026-12-15/lantern-shop.jpg", credit: "" },
  liXi: { src: "photos/wages-2026-12-15/li-xi.jpg", credit: "" },
  flowers: { src: "photos/wages-2026-12-15/chrysanthemum-farm.jpg", credit: "" },
  saigon: { src: "photos/ai-2026-12-13/hcmc-saigon.jpg", credit: "" },
  motorbikes: { src: "photos/fuel-2026-12-17/saigon-motorbikes.jpg", credit: "" },
} satisfies Record<string, Shot>;

/**
 * Back to big type: the channel owner found that the calm openings with small text at the top
 * (receipt, split, notification, fineprint; Dec 20 to 22) lost viewers. This one puts the whole
 * message in large uppercase words over a full photo from the first frame, slaps a price
 * sticker on a drawn glass within half a second, and hands over to the news after about 5 s.
 */
export const sugarHookOptions = {
  sticker: {
    style: "sticker",
    seconds: T.intro.cues.s2 + 0.1,
    shots: [{ src: M.hangMa.src, focus: "50% 40%" }],
    kicker: "TỪ 1/1/2027",
    headline: "Nước ngọt\n**bị đánh thuế**",
    english: [{ text: "Sugary drinks get a new tax", at: -0.3 }],
    question: { text: "Tết này **đắt hơn?**", at: T.intro.cues.s1 },
    sticker: { top: "THUẾ", value: "8%", at: 0.45, pulseAt: T.intro.cues.eight },
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * Sugary drinks tax, 23 December 2026. Under the amended Law on Special Consumption Tax
 * (66/2025/QH15, passed 14 June 2025), soft drinks to the national standard with more than 5 g
 * of sugar per 100 ml are taxed for the first time: 8% from 1 January 2027 and 10% from
 * 1 January 2028. Milk and milk products, mineral water and pure fruit and vegetable juice are
 * not covered. Tết Đinh Mùi falls on 6 February 2027, after the tax starts.
 */
export const sugar20261223: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Excise tax law",
  date: "December 23, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/sugar-2026-12-23-voice.wav",
  music: "audio/sugar-2026-12-23-music.wav",
  musicVolume: 0.1,
  tickers: [
    "Sugary drinks face an 8% excise tax from January 1, 2027",
    "Applies to drinks with over 5g of sugar per 100ml",
    "Milk, mineral water and pure fruit juice are exempt",
    "The rate rises to 10% from 2028",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: sugarHookOptions.sticker,
      category: "TAX",
      location: "FROM JANUARY 1",
      headline: "Sugary drinks get an 8% tax before Tết",
      visual: {
        type: "title",
        kicker: "SUGARY DRINKS",
        title: "NEW 8% TAX",
        subtitle: "Starts January 1, 2027",
        direction: "up",
      },
      photos: [{ ...M.hangMa, mode: "backdrop", dim: 0.62, zoom: "out" }],
      english:
        "From January 1, a new 8% **excise tax** on **sugary** drinks **takes effect**. It's the first time Vietnam has taxed them, and Tết comes right after, so your Tết drinks may cost more.",
      vietnamese:
        "Từ 1/1, **thuế tiêu thụ đặc biệt** 8% với đồ uống **có đường** chính thức **có hiệu lực**. Đây là lần đầu Việt Nam đánh thuế nhóm này, mà Tết lại đến ngay sau đó, nên đồ uống ngày Tết có thể đắt hơn.",
      vocab: [
        { word: "Excise tax", pos: "n", ipa: "/ˈeksaɪz tæks/", meaning: "thuế tiêu thụ đặc biệt" },
        { word: "Sugary", pos: "adj", ipa: "/ˈʃʊɡəri/", meaning: "có (nhiều) đường" },
        { word: "Take effect", pos: "v", ipa: "/teɪk ɪˈfekt/", meaning: "có hiệu lực" },
      ],
    },
    {
      type: "news",
      seconds: T.what.seconds,
      voice: T.what.voice,
      category: "TAX",
      location: "WHICH DRINKS?",
      headline: "Over 5g of sugar per 100ml: taxed",
      visual: {
        type: "versus",
        kicker: "WHICH DRINKS?",
        left: { name: "TAXED", note: "Soda, energy drinks, sweet tea", color: "#d0202e", icon: "cupSoda" },
        right: { name: "EXEMPT", note: "Milk, mineral water, pure juice", color: "#1f8a4c", icon: "milk" },
      },
      photos: [
        { ...M.lanterns, until: T.what.cues.s1 + 0.3, pan: 40 },
        { ...M.lanterns, mode: "backdrop", at: T.what.cues.s1 + 0.3, dim: 0.78, zoom: "out" },
      ],
      english:
        "Which drinks? **Soft drinks** with over 5 grams of sugar per 100 ml: most **fizzy** drinks, energy drinks and sweet bottled teas. Milk, mineral water and pure fruit juice are **exempt**.",
      vietnamese:
        "Đồ uống nào? **Nước ngọt** có trên 5 gam đường mỗi 100 ml: phần lớn nước **có ga**, nước tăng lực và trà đóng chai có đường. Sữa, nước khoáng và nước ép nguyên chất được **miễn thuế**.",
      vocab: [
        { word: "Soft drink", pos: "n", ipa: "/ˈsɔːft drɪŋk/", meaning: "nước ngọt" },
        { word: "Fizzy", pos: "adj", ipa: "/ˈfɪzi/", meaning: "có ga" },
        { word: "Exempt", pos: "adj", ipa: "/ɪɡˈzempt/", meaning: "được miễn (thuế)" },
      ],
    },
    {
      type: "news",
      seconds: T.why.seconds,
      voice: T.why.voice,
      category: "TAX",
      location: "WHY SUGAR?",
      headline: "The tax rises to 10% in 2028",
      visual: {
        type: "timeline",
        kicker: "THE PLAN",
        title: "SUGAR TAX STEPS UP",
        items: [
          { year: "2026", label: "0%", note: "No tax yet", icon: "cupSoda", at: T.why.cues.s1 + 0.4 },
          { year: "2027", label: "8%", note: "From Jan 1", icon: "percent", at: T.why.cues.s1 + 1.2 },
          { year: "2028", label: "10%", note: "From Jan 1", icon: "trendingUp", at: T.why.cues.s2 + 0.3 },
        ],
      },
      photos: [
        { ...M.saigon, until: T.why.cues.s1 + 0.4, pan: -40 },
        { ...M.saigon, mode: "backdrop", at: T.why.cues.s1 + 0.4, dim: 0.78, zoom: "out" },
      ],
      english:
        "Why? Too much sugar is linked to **obesity** and **diabetes**, and the tax aims to make people drink less. The rate rises to 10% in 2028. Tip: check the sugar on the **label**.",
      vietnamese:
        "Vì sao? Nạp quá nhiều đường liên quan đến **béo phì** và **tiểu đường**; thuế nhằm giúp mọi người uống ít đi. Mức thuế tăng lên 10% vào năm 2028. Mẹo: xem lượng đường trên **nhãn** trước khi mua.",
      vocab: [
        { word: "Obesity", pos: "n", ipa: "/oʊˈbiːsəti/", meaning: "béo phì" },
        { word: "Diabetes", pos: "n", ipa: "/ˌdaɪəˈbiːtiːz/", meaning: "bệnh tiểu đường" },
        { word: "Label", pos: "n", ipa: "/ˈleɪbl/", meaning: "nhãn (sản phẩm)" },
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
          word: "Sugary",
          pos: "adj",
          ipa: "/ˈʃʊɡəri/",
          meaning: "có (nhiều) đường",
          example: "**Sugary** drinks will cost more.",
          image: M.hangMa.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Excise tax",
          pos: "n",
          ipa: "/ˈeksaɪz tæks/",
          meaning: "thuế tiêu thụ đặc biệt",
          example: "An **excise tax** is added to the price.",
          image: M.lanterns.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Exempt",
          pos: "adj",
          ipa: "/ɪɡˈzempt/",
          meaning: "được miễn (thuế)",
          example: "Milk is **exempt** from the tax.",
          image: M.liXi.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Label",
          pos: "n",
          ipa: "/ˈleɪbl/",
          meaning: "nhãn (sản phẩm)",
          example: "Check the sugar on the **label**.",
          image: M.motorbikes.src,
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
      headline: "Will you drink less soda this Tết?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "WILL YOU DRINK LESS?", subtitle: "Tell us in the comments" },
      art: { icon: "cupSoda", satellites: ["percent", "heart", "milk"] },
      photos: [{ ...M.flowers, mode: "backdrop", dim: 0.62, zoom: "out" }],
      lines: [
        { text: "Will you drink **less** soda this Tết?", size: "md", at: T.card.cues.question },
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
