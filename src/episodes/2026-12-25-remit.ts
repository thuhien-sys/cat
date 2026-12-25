import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-25-remit.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * The Tết photos are the channel's own (photos/wages-2026-12-15); the dollar photos, Saigon and
 * the plane wing are CC0 (see the CREDITS.md in fed-2026-12-16, ai-2026-12-13 and
 * flights-2026-12-18). None shows a credit line. The globe in the opening is drawn from Natural
 * Earth's public-domain map, with Hoàng Sa and Trường Sa marked as Viet Nam's.
 */
const M = {
  liXi: { src: "photos/wages-2026-12-15/li-xi.jpg", credit: "" },
  lanterns: { src: "photos/wages-2026-12-15/lantern-shop.jpg", credit: "" },
  flowers: { src: "photos/wages-2026-12-15/chrysanthemum-farm.jpg", credit: "" },
  hangMa: { src: "photos/wages-2026-12-15/hang-ma-street.jpg", credit: "" },
  dollars: { src: "photos/fed-2026-12-16/dollars.jpg", credit: "" },
  dollarPile: { src: "photos/fed-2026-12-16/dollar-pile.jpg", credit: "" },
  saigon: { src: "photos/ai-2026-12-13/hcmc-saigon.jpg", credit: "" },
  planeWing: { src: "photos/flights-2026-12-18/plane-wing.jpg", credit: "" },
} satisfies Record<string, Shot>;

/**
 * Knowledge first (see "Định hướng kênh" in docs/FORMAT.md): the opening teaches the phrase
 * "send money home" with a picture of it. Red Tết envelopes fly to Viet Nam from where
 * Vietnamese people live and work abroad, while the voice says the phrase and then explains it.
 */
export const remitHookOptions = {
  globe: {
    style: "globe",
    seconds: T.intro.cues.families + 0.4,
    shots: [],
    kicker: "KIỀU HỐI = TIỀN GỬI VỀ NHÀ",
    headline: "Sending money\n**home**",
    // A few frames before the start, so the first word is already landing on frame 0.
    textAt: -0.15,
    home: { lat: 14.2, lon: 108.1, label: "VIETNAM" },
    arcs: [
      { label: "KOREA", lat: 36.5, lon: 127.9, start: -0.3, arrive: 1.1, nudge: [-70, -6] },
      { label: "JAPAN", lat: 36.2, lon: 138.3, start: 0.1, arrive: 1.7, nudge: [60, 40] },
      { label: "AUSTRALIA", lat: -33.5, lon: 150.0, start: 0.6, arrive: 2.4 },
      { label: "EUROPE", lat: 50.5, lon: 10.0, start: 1.1, arrive: 3.2 },
      { label: "USA", lat: 34.0, lon: -118.0, start: 1.6, arrive: T.intro.cues.families - 0.2 },
    ],
    spin: { from: 134, to: 118, lat: 12 },
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * Year-end remittances, 25 December 2026. The Prime Minister put remittances to Viet Nam in 2026
 * at about US$18 billion (Tiền Phong and CafeF, 9 December 2026). In Ho Chi Minh City, the
 * biggest receiver (US$10.34 billion in 2025), remittances fell 22.8% in the first half of 2026;
 * a 1% US federal excise tax on transfers funded with cash, money orders or cashier's checks
 * (from 1 January 2026; transfers from bank accounts and cards are exempt) was one reason cited,
 * with the cost of living. In the third quarter they rose 39.5% on the quarter and 3.6% on the
 * year, the first year-on-year rise of 2026; Asia sent over 52% in the first nine months. The
 * State Bank's Region 2 branch expects 9.5-9.8 billion for the city in 2026. Remittances are
 * exempt from personal income tax (Law 109/2025/QH15, Article 4).
 */
export const remit20261225: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "State Bank of Vietnam",
  date: "December 25, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/remit-2026-12-25-voice.wav",
  music: "audio/remit-2026-12-25-music.wav",
  musicVolume: 0.1,
  tickers: [
    "Vietnam may receive about $18 billion in remittances in 2026",
    "Ho Chi Minh City: down 23% in the first half, up again in the third quarter",
    "Asia now sends more than half of the city's remittances",
    "The 1% U.S. tax applies to cash transfers, not to bank-account transfers",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: remitHookOptions.globe,
      category: "ECONOMY",
      location: "VIETNAM",
      headline: "Money comes home for Tết",
      visual: {
        type: "title",
        kicker: "YEAR-END REMITTANCES",
        title: "SENDING MONEY HOME",
        subtitle: "Vietnam 2026: about $18 billion",
      },
      photos: [{ ...M.liXi, mode: "backdrop", dim: 0.62, zoom: "out" }],
      english:
        "**Sending money home**: before Tết, Vietnamese people around the world send money to their families. This money is called a **remittance**. In 2026, Vietnam may receive about $18 billion from **abroad**.",
      vietnamese:
        "**Gửi tiền về nhà**: trước Tết, người Việt khắp thế giới gửi tiền về cho gia đình. Khoản tiền này gọi là **kiều hối**. Năm 2026, Việt Nam có thể nhận khoảng 18 tỷ USD từ **nước ngoài**.",
      vocab: [
        { word: "Send money home", pos: "phr", ipa: "/send ˈmʌni hoʊm/", meaning: "gửi tiền về nhà" },
        { word: "Remittance", pos: "n", ipa: "/rɪˈmɪtns/", meaning: "kiều hối, tiền gửi về" },
        { word: "Abroad", pos: "adv", ipa: "/əˈbrɔːd/", meaning: "ở nước ngoài" },
      ],
    },
    {
      type: "news",
      seconds: T.twist.seconds,
      voice: T.twist.voice,
      category: "ECONOMY",
      location: "HO CHI MINH CITY",
      headline: "A slump, then a bounce back",
      visual: {
        type: "chain",
        kicker: "THE TWIST",
        title: "HO CHI MINH CITY, 2026",
        items: [
          { label: "First half: down 23%", direction: "down", at: T.twist.cues.s1 + 1.6 },
          { label: "1% U.S. tax on cash transfers", direction: "up", at: T.twist.cues.s2 + 0.9 },
          { label: "Third quarter: bounced back", direction: "up", at: T.twist.cues.s3 + 1.0 },
        ],
      },
      photos: [
        { ...M.saigon, until: T.twist.cues.s1 + 0.3, pan: 40 },
        { ...M.dollars, mode: "backdrop", at: T.twist.cues.s1 + 0.3, dim: 0.8, zoom: "out" },
      ],
      english:
        "But this year had a **twist**. Remittances to Ho Chi Minh City hit a **slump**, down 23% in the first half. One reason: a new 1% U.S. tax on transfers paid in cash. Then, in the third quarter, they **bounced back**.",
      vietnamese:
        "Nhưng năm nay có một **bước ngoặt**. Kiều hối về TP.HCM **sụt giảm mạnh**, giảm 23% trong nửa đầu năm. Một lý do: Mỹ thu thuế 1% nếu người gửi trả bằng tiền mặt. Sang quý 3, kiều hối đã **phục hồi**.",
      vocab: [
        { word: "Twist", pos: "n", ipa: "/twɪst/", meaning: "bước ngoặt bất ngờ" },
        { word: "Slump", pos: "n", ipa: "/slʌmp/", meaning: "sự sụt giảm mạnh" },
        { word: "Bounce back", pos: "phr v", ipa: "/baʊns bæk/", meaning: "phục hồi, bật tăng trở lại" },
      ],
    },
    {
      type: "news",
      seconds: T.tips.seconds,
      voice: T.tips.voice,
      category: "ECONOMY",
      location: "SMART MOVES",
      headline: "3 tips before you send money",
      visual: {
        type: "checklist",
        kicker: "SMART MOVES",
        title: "SENDING MONEY HOME",
        items: [
          { label: "Compare the exchange rate", note: "Not just the fee", at: T.tips.cues.s1 + 0.4 },
          { label: "Use a bank or a licensed company", at: T.tips.cues.s2 + 0.3 },
          { label: "Tax-free in Vietnam", note: "Remittances", at: T.tips.cues.s3 + 1.2 },
        ],
      },
      photos: [
        { ...M.dollarPile, until: T.tips.cues.s1 + 0.3, pan: -40 },
        { ...M.lanterns, mode: "backdrop", at: T.tips.cues.s1 + 0.3, dim: 0.8, zoom: "out" },
      ],
      english:
        "Sending money home? Compare the **exchange rate**, not just the fee. Use a bank or a **licensed** company. And good news: in Vietnam, remittances are **tax-free**.",
      vietnamese:
        "Gửi tiền về nhà? Hãy so **tỷ giá**, không chỉ so phí. Gửi qua ngân hàng hoặc công ty chuyển tiền **được cấp phép**. Tin vui: ở Việt Nam, kiều hối **được miễn thuế** thu nhập cá nhân.",
      vocab: [
        { word: "Exchange rate", pos: "n", ipa: "/ɪksˈtʃeɪndʒ reɪt/", meaning: "tỷ giá" },
        { word: "Licensed", pos: "adj", ipa: "/ˈlaɪsnst/", meaning: "được cấp phép" },
        { word: "Tax-free", pos: "adj", ipa: "/ˌtæks ˈfriː/", meaning: "được miễn thuế" },
      ],
    },
    {
      type: "review",
      seconds: T.review.seconds,
      voice: T.review.voice,
      kicker: "QUICK REVIEW",
      title: "4 phrases from today's news",
      cards: [
        {
          word: "Send money home",
          pos: "phr",
          ipa: "/send ˈmʌni hoʊm/",
          meaning: "gửi tiền về nhà",
          example: "She **sends money home** every month.",
          image: M.liXi.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Bounce back",
          pos: "phr v",
          ipa: "/baʊns bæk/",
          meaning: "phục hồi, bật tăng trở lại",
          example: "Remittances **bounced back** in the third quarter.",
          image: M.saigon.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Exchange rate",
          pos: "n",
          ipa: "/ɪksˈtʃeɪndʒ reɪt/",
          meaning: "tỷ giá",
          example: "Check the **exchange rate** first.",
          image: M.dollars.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Tax-free",
          pos: "adj",
          ipa: "/ˌtæks ˈfriː/",
          meaning: "được miễn thuế",
          example: "Remittances are **tax-free** in Vietnam.",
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
      category: "ECONOMY",
      location: "YOUR VIEW",
      headline: "Would you work abroad?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "WORK ABROAD?", subtitle: "Tell us in the comments" },
      art: { icon: "plane", satellites: ["banknote", "house", "handCoins"] },
      photos: [{ ...M.planeWing, mode: "backdrop", dim: 0.55, zoom: "out" }],
      lines: [
        { text: "Would you **work abroad**?", size: "md", at: T.card.cues.question },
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
