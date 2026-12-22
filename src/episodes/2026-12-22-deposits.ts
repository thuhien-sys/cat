import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-22-deposits.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * The lì xì, lantern and Hàng Mã photos are the channel's own (photos/wages-2026-12-15); the
 * gold bars (photos/fed-2026-12-16/gold.jpg) and the Saigon skyline
 * (photos/ai-2026-12-13/hcmc-saigon.jpg) are CC0. None shows a credit line.
 */
const M = {
  liXi: { src: "photos/wages-2026-12-15/li-xi.jpg", credit: "" },
  lanterns: { src: "photos/wages-2026-12-15/lantern-shop.jpg", credit: "" },
  hangMa: { src: "photos/wages-2026-12-15/hang-ma-street.jpg", credit: "" },
  gold: { src: "photos/fed-2026-12-16/gold.jpg", credit: "" },
  saigon: { src: "photos/ai-2026-12-13/hcmc-saigon.jpg", credit: "" },
} satisfies Record<string, Shot>;

/**
 * The opening: a drawn year-end deposit poster ("GỬI TIẾT KIỆM, TRÚNG CĂN HỘ 3 TỶ") with small
 * print at the bottom; a magnifying glass reads it phrase by phrase. The poster is an
 * illustration of a typical offer, not any one bank's: no real bank's name or logo, and its
 * conditions are the kind reported this month (deposits from 100 million to 1 billion dong,
 * terms of 6 to 12 months, counter only). Earlier hooks: flashcuts (Dec 15), truefalse and
 * moment (Dec 16), versus and counter (Dec 17), question and calendar (Dec 18), scale and
 * receipt (Dec 20), split and notification (Dec 21).
 */
export const depositsHookOptions = {
  fineprint: {
    style: "fineprint",
    seconds: T.intro.cues.s5 + 0.2,
    shots: [],
    kicker: "CUỐI NĂM · TIỀN GỬI",
    lines: [
      // Already in place on the first frame, so the opening frame reads as a cover.
      { text: "Gửi tiền, trúng căn hộ?", at: -0.5 },
      { text: "**Đọc chữ nhỏ trước đã.**", at: T.intro.cues.s2 },
    ],
    english: [
      { text: "“Save with us, win an apartment!”", at: -0.3 },
      { text: "Sounds tempting?", at: T.intro.cues.s1 },
      { text: "Now read the fine print.", at: T.intro.cues.s2 },
      { text: "It's only a lucky draw.", at: T.intro.cues.s3 },
      { text: "A big deposit, for six months or more.", at: T.intro.cues.s4 },
    ],
    poster: {
      ribbon: "ƯU ĐÃI CUỐI NĂM",
      lead: "GỬI TIẾT KIỆM",
      prize: "TRÚNG CĂN HỘ",
      value: "3 TỶ",
      unit: "ĐỒNG",
      perks: [
        { icon: "gem", text: "Vàng miếng" },
        { icon: "smartphone", text: "Điện thoại" },
        { icon: "banknote", text: "Tiền mặt" },
      ],
      fine: [
        [{ text: "(*) " }, { text: "Quay số may mắn", markAt: T.intro.cues.s3 + 0.15 }, { text: ". Số lượng giải có hạn." }],
        [{ text: "Áp dụng cho khoản gửi mới " }, { text: "từ 200 triệu đồng", markAt: T.intro.cues.big + 0.2 }, { text: "," }],
        [{ text: "kỳ hạn từ 6 tháng", markAt: T.intro.cues.six + 0.15 }, { text: ", mở tại quầy." }],
        [{ text: "Rút trước hạn: không nhận quà." }],
      ],
      stops: [
        { line: 0, x: 118, at: T.intro.cues.s3 - 0.1 },
        { line: 1, x: 350, at: T.intro.cues.big },
        { line: 2, x: 88, at: T.intro.cues.six - 0.05 },
      ],
    },
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * Year-end deposit prizes, 22 December 2026. VietNamNet (21 Dec) and the daily rate round-ups
 * (22 Dec) report banks racing to win deposits before Tết with prizes: one bank's lucky draw
 * for an apartment worth 3 billion dong, plus gold (5 chỉ to 1 lượng) and phones; 100,000 dong
 * cash for counter deposits at another (14 Dec to 31 Jan); gifts for new counter deposits from
 * 100 or 200 million dong with terms of at least 6 months; and a digital bank adding 1.8 to
 * 2.2 points on its 6.9% rate for 6 to 18 months (up to 9.1%). Meanwhile listed rates are
 * easing: the number of banks listing 7% for 12 months fell from five to three, and the big
 * state banks hold 6.8%.
 */
export const deposits20261222: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Bank deposits",
  date: "December 22, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/deposits-2026-12-22-voice.wav",
  music: "audio/deposits-2026-12-22-music.wav",
  musicVolume: 0.1,
  tickers: [
    "Banks offer apartments, gold and phones to win year-end deposits",
    "Only 3 banks still list 7% for 12-month deposits, down from 5",
    "Big state banks hold 12-month rates at 6.8%",
    "Check the minimum, the term and early-withdrawal rules first",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: depositsHookOptions.fineprint,
      category: "BANKING",
      location: "YEAR-END SAVINGS",
      headline: "Banks race for deposits with prizes before Tết",
      visual: {
        type: "title",
        kicker: "BEFORE TẾT",
        title: "SAVE AND WIN?",
        subtitle: "Read the fine print first",
      },
      photos: [{ ...M.liXi, mode: "backdrop", dim: 0.62, zoom: "out" }],
      english:
        "Banks are offering **prizes** to win your savings: apartments, gold bars and phones. But read the **fine print**. Many are lucky draws, and most need a big **deposit** for six months or more.",
      vietnamese:
        "Ngân hàng tung **giải thưởng** để hút tiền gửi: căn hộ, vàng miếng, điện thoại. Nhưng hãy đọc **chữ nhỏ**. Nhiều chương trình chỉ là quay số may mắn, và phần lớn đòi **khoản gửi** lớn, kỳ hạn từ 6 tháng.",
      vocab: [
        { word: "Prize", pos: "n", ipa: "/praɪz/", meaning: "giải thưởng" },
        { word: "Fine print", pos: "n", ipa: "/ˈfaɪn prɪnt/", meaning: "điều kiện in chữ nhỏ" },
        { word: "Deposit", pos: "n", ipa: "/dɪˈpɑːzɪt/", meaning: "khoản tiền gửi" },
      ],
    },
    {
      type: "news",
      seconds: T.offers.seconds,
      voice: T.offers.voice,
      category: "BANKING",
      location: "ON OFFER",
      headline: "Apartments, gold and bonus interest for savers",
      visual: {
        type: "board",
        kicker: "YEAR-END OFFERS",
        title: "WHAT BANKS OFFER",
        rows: [
          { label: "Apartment", note: "Lucky draw · one bank", icon: "house", value: "3B VND", at: T.offers.cues.s1 + 0.6 },
          { label: "Gold bars", note: "Lucky draw · up to 1 tael", icon: "gem", value: "1 tael", at: T.offers.cues.s2 + 0.3 },
          { label: "Cash gift", note: "Saving at the counter", icon: "banknote", value: "100K VND", at: T.offers.cues.s2 + 1.4 },
          {
            label: "Bonus interest",
            note: "Digital bank · 6–18 months",
            icon: "percent",
            value: "9.1%",
            change: "+2.2",
            direction: "up",
            at: T.offers.cues.s3 + 0.6,
          },
        ],
      },
      photos: [
        { ...M.gold, until: T.offers.cues.s1 + 0.6, pan: 40 },
        { ...M.gold, mode: "backdrop", at: T.offers.cues.s1 + 0.6, dim: 0.8, zoom: "out" },
      ],
      english:
        "One bank is **raffling** an apartment worth 3 billion dong. Others give gold, phones or cash. A digital bank adds **bonus** interest, up to about 9% a year. Before Tết, people take out cash, and banks need deposits to keep **lending**.",
      vietnamese:
        "Một ngân hàng **quay số** trúng căn hộ 3 tỷ đồng. Nơi khác tặng vàng, điện thoại hay tiền mặt. Một ngân hàng số cộng lãi **thưởng**, lên khoảng 9%/năm. Trước Tết, người dân rút tiền mặt, còn ngân hàng cần tiền gửi để tiếp tục **cho vay**.",
      vocab: [
        { word: "Raffle", pos: "v", ipa: "/ˈræfl/", meaning: "quay số trúng thưởng" },
        { word: "Bonus", pos: "n", ipa: "/ˈboʊnəs/", meaning: "phần thưởng thêm" },
        { word: "Lending", pos: "n", ipa: "/ˈlendɪŋ/", meaning: "việc cho vay" },
      ],
    },
    {
      type: "news",
      seconds: T.check.seconds,
      voice: T.check.voice,
      category: "BANKING",
      location: "SMART SAVING",
      headline: "Three things to check before you deposit",
      visual: {
        type: "checklist",
        kicker: "BEFORE YOU DEPOSIT",
        title: "CHECK 3 THINGS",
        items: [
          { label: "The interest rate", note: "Only 3 banks still pay 7% for 12 months", at: T.check.cues.s1 + 0.4 },
          { label: "The term", note: "Withdraw early, earn far less", at: T.check.cues.s2 + 0.4 },
          { label: "The minimum amount", note: "And counter-only rules", at: T.check.cues.s3 + 0.4 },
        ],
        stamp: { text: "READ FIRST", at: T.check.cues.s4 + 0.5 },
      },
      photos: [
        { ...M.saigon, until: T.check.cues.s1 + 0.4, pan: -40 },
        { ...M.saigon, mode: "backdrop", at: T.check.cues.s1 + 0.4, dim: 0.78, zoom: "out" },
      ],
      english:
        "Check three things. The **interest** rate: only 3 banks still pay 7% for 12 months, down from 5. The **term**: withdraw early and you usually earn far less. The **minimum** amount. A prize is a maybe; interest is what you earn.",
      vietnamese:
        "Kiểm tra 3 điều. **Lãi suất**: chỉ còn 3 ngân hàng trả 7% cho kỳ hạn 12 tháng, trước là 5. **Kỳ hạn**: rút trước hạn thường nhận lãi thấp hơn nhiều. Số tiền gửi **tối thiểu**. Giải thưởng chỉ là “có thể”, tiền lãi mới là thứ bạn chắc chắn nhận.",
      vocab: [
        { word: "Interest", pos: "n", ipa: "/ˈɪntrəst/", meaning: "tiền lãi, lãi suất" },
        { word: "Term", pos: "n", ipa: "/tɜːrm/", meaning: "kỳ hạn" },
        { word: "Minimum", pos: "adj", ipa: "/ˈmɪnɪməm/", meaning: "tối thiểu" },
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
          word: "Fine print",
          pos: "n",
          ipa: "/ˈfaɪn prɪnt/",
          meaning: "điều kiện in chữ nhỏ",
          example: "Always read the **fine print**.",
          image: M.liXi.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Deposit",
          pos: "n",
          ipa: "/dɪˈpɑːzɪt/",
          meaning: "khoản tiền gửi",
          example: "You need a big **deposit** to join the draw.",
          image: M.gold.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Interest",
          pos: "n",
          ipa: "/ˈɪntrəst/",
          meaning: "tiền lãi, lãi suất",
          example: "The **interest** is what you actually earn.",
          image: M.saigon.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Term",
          pos: "n",
          ipa: "/tɜːrm/",
          meaning: "kỳ hạn",
          example: "Withdraw before the **term** ends, and you earn less.",
          image: M.lanterns.src,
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
      category: "BANKING",
      location: "YOUR VIEW",
      headline: "Prize or a higher rate?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "PRIZE OR RATE?", subtitle: "Tell us in the comments" },
      art: { icon: "piggyBank", satellites: ["house", "percent", "gem"] },
      photos: [{ ...M.hangMa, mode: "backdrop", dim: 0.62, zoom: "out" }],
      lines: [
        { text: "A **prize**, or a higher **rate**?", size: "md", at: T.card.cues.question },
        { text: "Which would you **choose**?", size: "md", at: T.card.cues.options },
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
