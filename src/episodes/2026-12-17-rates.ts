import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-17-rates.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * Photos reused from earlier episodes. The Fed photos are public domain or CC0, the Ho Chi Minh
 * City skyline is CC0 and the lì xì photo is the channel's own, so they show no credit line. The
 * State Bank headquarters is CC BY-SA 4.0 and carries its small credit line, as on Dec 14.
 */
const M = {
  fedBuilding: { src: "photos/fed-2026-12-16/fed-building.jpg", credit: "" },
  fomcRoom: { src: "photos/fed-2026-12-16/fomc-room.jpg", credit: "" },
  dollars: { src: "photos/fed-2026-12-16/dollars.jpg", credit: "", focus: "50% 45%" },
  hcmc: { src: "photos/ai-2026-12-13/hcmc-saigon.jpg", credit: "" },
  sbv: { src: "photos/gdp-2026-12-14/sbv-hq.jpg", credit: "Photo: The Hanoian / CC BY-SA 4.0 / Wikimedia Commons" },
  liXi: { src: "photos/wages-2026-12-15/li-xi.jpg", credit: "" },
} satisfies Record<string, Shot>;

const shot = ({ src, focus }: Shot) => ({ src, focus });

/**
 * Ways to open the story. Recent episodes used flashcuts (Dec 15), truefalse (Fed, Dec 16) and
 * the handshake moment (trade, Dec 16), so this one uses `versus`: the world raising rates on
 * top, Vietnam's banks cutting below, then "NGƯỢC CHIỀU" slams onto the divider as the narrator
 * says "cutting".
 */
export const ratesHookOptions = {
  versus: {
    style: "versus",
    seconds: T.intro.cues.s2 - 0.05,
    shots: [shot(M.fedBuilding), shot(M.hcmc)],
    kicker: "Lãi suất tháng 12",
    before: { label: "Mỹ · châu Âu · Nhật", value: "ĐANG TĂNG" },
    after: { label: "Ngân hàng Việt Nam", value: "LẠI GIẢM", at: T.intro.cues.s1 },
    change: { text: "NGƯỢC CHIỀU", at: T.intro.cues.cut, direction: "down" },
  },
  counter: {
    style: "counter",
    seconds: 3.0,
    shots: [shot(M.hcmc), shot(M.liXi), shot(M.fedBuilding)],
    kicker: "Gửi tiết kiệm 12 tháng",
    figure: { value: 5.4, decimals: 1, decimalMark: ",", suffix: "%" },
    subtitle: "Ngân hàng **lại giảm** lãi suất",
    english: "Vietnam's banks cut rates again",
    landAt: 1.9,
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * The world raises interest rates while Vietnam's banks cut theirs, 17 December 2026.
 * Figures: ABBank (−0.2 point, 6–36 months) and ACB (−0.05 to −0.4 point) cut deposit rates on
 * December 16; the big four state banks list 5.4% a year for 12 months at the counter. On
 * October 19 the State Bank asked all 46 commercial banks to cut listed deposit rates by at least
 * 0.5 point for terms of 6 months or more; by November 4 all 46 had, and average rates on new
 * loans were 0.2–0.5 point lower than in early October. Deposit rates are still well above their
 * level at the start of 2026. The Fed raised its target range to 4.00–4.25% on December 9; the
 * ECB was expected to lift its deposit rate from 2.50% to 2.75% on December 17 (73 of 73
 * economists in a Reuters poll) and the Bank of Japan from 1.25% to 1.50% on December 18
 * (70 of 70).
 */
export const rates20261217: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Banking & rates",
  date: "December 17, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/rates-2026-12-17-voice.wav",
  music: "audio/rates-2026-12-17-music.wav",
  musicVolume: 0.1,
  tickers: [
    "ABBank and ACB cut savings rates again on December 16",
    "Big four state banks: 5.4% a year for 12-month deposits",
    "The ECB is expected to raise its deposit rate to 2.75% today",
    "The Bank of Japan is expected to raise its rate to 1.5% on December 18",
    "All 46 commercial banks have cut deposit rates by at least 0.5 point since October",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: ratesHookOptions.versus,
      category: "BANKING",
      location: "SAVINGS RATES",
      headline: "Vietnam's banks cut rates again",
      visual: {
        type: "title",
        kicker: "SAVINGS RATES IN VIETNAM",
        title: "GOING DOWN",
        subtitle: "ABBank and ACB cut again · Dec 16",
        direction: "down",
      },
      photos: [{ ...M.hcmc, mode: "backdrop", dim: 0.55, zoom: "out" }],
      english:
        "The world is raising **interest rates**. But in Vietnam, banks are **cutting** them. On December 16, ABBank and ACB **lowered** their savings rates again.",
      vietnamese:
        "Thế giới đang tăng **lãi suất**. Nhưng ở Việt Nam, các ngân hàng lại đang **giảm**. Ngày 16/12, ABBank và ACB tiếp tục **hạ** lãi suất tiết kiệm.",
      vocab: [
        { word: "Interest rate", pos: "n", ipa: "/ˈɪntrəst reɪt/", meaning: "lãi suất" },
        { word: "Cut", pos: "v", ipa: "/kʌt/", meaning: "cắt giảm" },
        { word: "Lower", pos: "v", ipa: "/ˈloʊər/", meaning: "hạ, giảm" },
      ],
    },
    {
      type: "news",
      seconds: T.world.seconds,
      voice: T.world.voice,
      category: "BANKING",
      location: "WORLD RATES",
      headline: "The US, Europe and Japan raise rates",
      visual: {
        type: "board",
        kicker: "CENTRAL BANKS",
        title: "RATES GOING UP",
        rows: [
          {
            label: "US Federal Reserve",
            note: "Raised on December 9",
            icon: "landmark",
            value: "4–4.25%",
            change: "+0.25",
            direction: "up",
            at: T.world.cues.s0 + 0.8,
          },
          {
            label: "European Central Bank",
            note: "Expected today · now 2.50%",
            icon: "landmark",
            value: "2.75%",
            change: "+0.25",
            direction: "up",
            at: T.world.cues.s1 + 0.6,
          },
          {
            label: "Bank of Japan",
            note: "Expected tomorrow · now 1.25%",
            icon: "landmark",
            value: "1.50%",
            change: "+0.25",
            direction: "up",
            at: T.world.cues.s2 + 0.6,
          },
        ],
      },
      photos: [
        { ...M.fedBuilding, until: T.world.cues.s0 + 0.8, pan: 50 },
        { ...M.fomcRoom, mode: "backdrop", at: T.world.cues.s0 + 0.8, dim: 0.8, pan: -40 },
      ],
      english:
        "Last week, America's **central bank** raised its key rate to 4–4.25%. Today, Europe's central bank is **expected** to raise its rate to 2.75%. And tomorrow, Japan will likely **follow**, to 1.5%.",
      vietnamese:
        "Tuần trước, **ngân hàng trung ương** Mỹ nâng lãi suất chủ chốt lên 4–4,25%. Hôm nay, ngân hàng trung ương châu Âu **được dự báo** nâng lãi suất lên 2,75%. Và ngày mai, Nhật Bản nhiều khả năng sẽ **làm theo**, lên 1,5%.",
      vocab: [
        { word: "Central bank", pos: "n", ipa: "/ˈsentrəl bæŋk/", meaning: "ngân hàng trung ương" },
        { word: "Expected", pos: "adj", ipa: "/ɪkˈspektɪd/", meaning: "được dự báo" },
        { word: "Follow", pos: "v", ipa: "/ˈfɑːloʊ/", meaning: "làm theo" },
      ],
    },
    {
      type: "news",
      seconds: T.why.seconds,
      voice: T.why.voice,
      category: "BANKING",
      location: "WHY CUT?",
      headline: "The State Bank wants cheaper loans",
      visual: {
        type: "chain",
        kicker: "THE STATE BANK'S PLAN",
        title: "WHY CUT RATES?",
        items: [
          { label: "Deposit rates", direction: "down", at: T.why.cues.deposit },
          { label: "Loan rates", direction: "down", at: T.why.cues.loans },
          { label: "Business borrowing", direction: "up", at: T.why.cues.s3 + 0.4 },
          { label: "Economic growth", direction: "up", at: T.why.cues.grow + 1.2 },
        ],
      },
      photos: [{ ...M.sbv, mode: "backdrop", dim: 0.74, pan: 40 }],
      english:
        "So why is Vietnam going the other way? In October, the State Bank asked all 46 **commercial banks** to cut **deposit** rates by at least half a point. Cheaper deposits mean cheaper **loans**. And cheaper loans help businesses grow, as Vietnam aims for double-digit growth.",
      vietnamese:
        "Vậy vì sao Việt Nam đi ngược chiều? Tháng 10, Ngân hàng Nhà nước yêu cầu cả 46 **ngân hàng thương mại** giảm lãi suất **tiền gửi** ít nhất 0,5 điểm %. Tiền gửi rẻ hơn thì **khoản vay** cũng rẻ hơn. Vay rẻ giúp doanh nghiệp mở rộng, khi Việt Nam đặt mục tiêu tăng trưởng hai con số.",
      vocab: [
        { word: "Commercial bank", pos: "n", ipa: "/kəˈmɜːrʃəl bæŋk/", meaning: "ngân hàng thương mại" },
        { word: "Deposit", pos: "n", ipa: "/dɪˈpɑːzɪt/", meaning: "tiền gửi" },
        { word: "Loan", pos: "n", ipa: "/loʊn/", meaning: "khoản vay" },
      ],
    },
    {
      type: "news",
      seconds: T.you.seconds,
      voice: T.you.voice,
      category: "BANKING",
      location: "YOUR MONEY",
      headline: "What it means for savers and borrowers",
      visual: {
        type: "points",
        label: "WHAT IT MEANS",
        points: [
          "12 months at the big state banks: 5.4% a year",
          "Still higher than at the start of 2026",
          "New loans: already a little cheaper",
        ],
        icons: ["piggyBank", "trendingUp", "handCoins"],
        pointsAt: [T.you.cues.s1 + 0.6, T.you.cues.s2, T.you.cues.s3 + 0.5],
      },
      photos: [
        { ...M.liXi, until: T.you.cues.s1 + 0.6, pan: -40 },
        { ...M.liXi, mode: "backdrop", at: T.you.cues.s1 + 0.6, dim: 0.78, zoom: "out" },
      ],
      english:
        "What does it mean for your **savings**? At the four big state banks, a 12-month **term** now pays 5.4% a year. That's still higher than at the start of the year. And if you **borrow**, new loans are already a little cheaper.",
      vietnamese:
        "Điều này có ý nghĩa gì với **tiền tiết kiệm** của bạn? Tại bốn ngân hàng quốc doanh lớn, gửi **kỳ hạn** 12 tháng hiện được 5,4%/năm, vẫn cao hơn hồi đầu năm. Còn nếu bạn **vay**, các khoản vay mới đã rẻ hơn một chút.",
      vocab: [
        { word: "Savings", pos: "n", ipa: "/ˈseɪvɪŋz/", meaning: "tiền tiết kiệm" },
        { word: "Term", pos: "n", ipa: "/tɜːrm/", meaning: "kỳ hạn" },
        { word: "Borrow", pos: "v", ipa: "/ˈbɑːroʊ/", meaning: "vay" },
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
          example: "Vietnam's banks are **cutting** rates.",
          image: M.hcmc.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Central bank",
          pos: "n",
          ipa: "/ˈsentrəl bæŋk/",
          meaning: "ngân hàng trung ương",
          example: "Europe's **central bank** may raise rates today.",
          image: M.fedBuilding.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Deposit",
          pos: "n",
          ipa: "/dɪˈpɑːzɪt/",
          meaning: "tiền gửi",
          example: "Cheaper **deposits** mean cheaper loans.",
          image: M.liXi.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Borrow",
          pos: "v",
          ipa: "/ˈbɑːroʊ/",
          meaning: "vay",
          example: "If you **borrow**, loans are a little cheaper.",
          image: M.dollars.src,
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
      headline: "Still saving at 5.4%?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "STILL SAVING?", subtitle: "Tell us in the comments" },
      art: { icon: "piggyBank", satellites: ["percent", "coins", "house"] },
      photos: [{ ...M.hcmc, mode: "backdrop", dim: 0.62, zoom: "out" }],
      lines: [{ text: "At **5.4%** a year, will you keep saving in the bank?", size: "md", at: T.card.cues.question }],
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
