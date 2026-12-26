import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-27-stocks.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * Real photos from Wikimedia Commons (see photos/stocks-2026-12-27/CREDITS.md). Syced's two
 * photos of the Ho Chi Minh City Stock Exchange and the two Pixabay price screens are CC0; the
 * HOSE building (Ngô Trung, CC BY-SA 3.0) and the Hanoi Stock Exchange (Richard Mortel, CC BY
 * 2.0) carry a small credit line.
 */
const M = {
  hoseNight: { src: "photos/stocks-2026-12-27/hose-night.jpg", credit: "" },
  hoseDay: { src: "photos/stocks-2026-12-27/hose-day-aerial.jpg", credit: "" },
  hoseOld: {
    src: "photos/stocks-2026-12-27/hose-old-building.jpg",
    credit: "Photo: Ngô Trung / CC BY-SA 3.0 / Wikimedia Commons",
  },
  hnx: {
    src: "photos/stocks-2026-12-27/hnx-hanoi.jpg",
    credit: "Photo: Richard Mortel / CC BY 2.0 / Wikimedia Commons",
  },
  board: { src: "photos/stocks-2026-12-27/price-board.jpg", credit: "" },
  charts: { src: "photos/stocks-2026-12-27/charts-monitor.jpg", credit: "" },
} satisfies Record<string, Shot>;

/**
 * The fixed "Today News" opening (the owner's Canva design, see docs/FORMAT.md) over the Ho Chi
 * Minh City Stock Exchange at night, its tower sign lit: the place the 299 stocks move to.
 */
export const stocksHookOptions = {
  today: {
    style: "today",
    seconds: T.intro.cues.s2 + 0.2,
    shots: [{ src: "photos/stocks-2026-12-27/hose-night-portrait.jpg", focus: "50% 60%" }],
    tag: "Today News",
    date: { month: "December", day: 27, year: 2026 },
    title: "Stocks move\nhouse",
    teaser: "Sàn chứng khoán = nơi mua bán cổ phiếu. Từ thứ Hai 28/12, 299 mã trên sàn HNX chuyển sang HOSE. Nhà đầu tư cần biết gì?",
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * 299 listed stocks move from the Hanoi Stock Exchange (HNX) to the Ho Chi Minh City Stock
 * Exchange (HOSE), 27 December 2026 (VietnamPlus, Báo Pháp luật, VnBusiness, SGGP, 22-26
 * December 2026; VNX decision 122/QĐ-SGDCKVN, 22 December 2026; Circular 139/2025/TT-BTC).
 * 23 December was their last session on HNX; trading paused 24-25 December; they trade on HOSE
 * from Monday 28 December, which then lists about 703 stocks. Their daily price band narrows
 * from ±10% to ±7%. Investors do not sell and buy back or do any paperwork. HNX-Index and HNX30
 * stop; the moved stocks join the VN-Index. HOSE keeps all stocks, fund certificates and covered
 * warrants; HNX specialises in bonds and derivatives. Trading value on HNX was about 5% of HOSE's.
 */
export const stocks20261227: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Vietnam Exchange (VNX)",
  date: "December 27, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/stocks-2026-12-27-voice.wav",
  music: "audio/stocks-2026-12-27-music.wav",
  musicVolume: 0.1,
  tickers: [
    "From Monday, December 28, 299 stocks move from HNX in Hanoi to HOSE in Ho Chi Minh City",
    "HOSE will list about 703 stocks",
    "Daily price limit for these stocks: 7%, down from 10%",
    "Investors do not need to sell shares or fill in forms",
    "HNX will focus on bonds and derivatives",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: stocksHookOptions.today,
      category: "STOCKS",
      location: "HNX TO HOSE",
      headline: "299 stocks move to Ho Chi Minh City",
      visual: {
        type: "title",
        kicker: "FROM MONDAY, DEC 28",
        title: "299 STOCKS MOVE",
        subtitle: "From Hanoi (HNX) to HCMC (HOSE)",
      },
      photos: [
        { ...M.hnx, until: T.intro.cues.hcm - 0.1, pan: 40 },
        { ...M.hoseDay, mode: "backdrop", at: T.intro.cues.hcm - 0.1, dim: 0.38, zoom: "out", focus: "50% 60%" },
      ],
      english:
        "A **stock exchange** is a market where people buy and sell company shares. From Monday, December 28, 299 stocks **listed** in Hanoi **move house** to the Ho Chi Minh City Stock Exchange (HOSE). It will then list about 703 stocks.",
      vietnamese:
        "**Sàn chứng khoán** là nơi mua bán cổ phiếu của các công ty. Từ thứ Hai 28/12, 299 mã cổ phiếu đang **niêm yết** ở sàn Hà Nội (HNX) **chuyển nhà** sang sàn TP.HCM (HOSE). Khi đó, HOSE có khoảng 703 mã.",
      vocab: [
        { word: "Stock exchange", pos: "n", ipa: "/stɑːk ɪksˈtʃeɪndʒ/", meaning: "sàn giao dịch chứng khoán" },
        { word: "Listed", pos: "adj", ipa: "/ˈlɪstɪd/", meaning: "được niêm yết (trên sàn)" },
        { word: "Move house", pos: "phr", ipa: "/muːv haʊs/", meaning: "chuyển nhà" },
      ],
    },
    {
      type: "news",
      seconds: T.what.seconds,
      voice: T.what.voice,
      category: "STOCKS",
      location: "FOR INVESTORS",
      headline: "Same shares, tighter price limit",
      visual: {
        type: "title",
        kicker: "FOR INVESTORS",
        title: "7% A DAY, NOT 10%",
        subtitle: "No need to sell or fill in forms",
      },
      photos: [
        { ...M.board, until: T.what.cues.s2 + 0.3, pan: 40 },
        { ...M.board, mode: "backdrop", at: T.what.cues.s2 + 0.3, dim: 0.4, zoom: "out" },
      ],
      english:
        "What changes for investors? **No action needed**: you don't have to sell your shares or fill in any forms. But the daily **price limit** gets tighter: these stocks can rise or fall up to 7% a day, not 10%. The HNX-**Index** stops; they join the VN-Index.",
      vietnamese:
        "Nhà đầu tư cần biết gì? **Không cần làm gì**: không phải bán cổ phiếu hay làm thủ tục. Nhưng **biên độ giá** hẹp lại: mỗi phiên, giá các mã này chỉ được tăng hoặc giảm tối đa 7%, thay vì 10%. **Chỉ số** HNX-Index ngừng tính; các mã này vào VN-Index.",
      vocab: [
        { word: "No action needed", pos: "phr", ipa: "/noʊ ˈækʃn ˈniːdɪd/", meaning: "không cần làm gì" },
        { word: "Price limit", pos: "n", ipa: "/praɪs ˈlɪmɪt/", meaning: "biên độ giá (trong một phiên)" },
        { word: "Index", pos: "n", ipa: "/ˈɪndeks/", meaning: "chỉ số" },
      ],
    },
    {
      type: "news",
      seconds: T.why.seconds,
      voice: T.why.voice,
      category: "STOCKS",
      location: "WHY THE MOVE?",
      headline: "One exchange for all stocks",
      visual: {
        type: "title",
        kicker: "WHY THE MOVE?",
        title: "ONE STOCK EXCHANGE",
        subtitle: "Hanoi: bonds & derivatives",
      },
      photos: [
        { ...M.hoseOld, until: T.why.cues.s2 + 0.3, pan: -40 },
        { ...M.charts, mode: "backdrop", at: T.why.cues.s2 + 0.3, dim: 0.42, zoom: "out" },
      ],
      english:
        "Why the move? Vietnam wants all stocks on one exchange. The Hanoi exchange will **specialize in** **bonds** and derivatives. Trading in Hanoi was only about 5% of the value in Ho Chi Minh City, so these stocks may get more **liquidity**: easier to buy and sell.",
      vietnamese:
        "Vì sao? Việt Nam muốn gom mọi cổ phiếu về một sàn. Sàn Hà Nội sẽ **chuyên về** **trái phiếu** và phái sinh. Giá trị giao dịch ở HNX chỉ bằng khoảng 5% so với HOSE, nên các mã này có thể có **thanh khoản** tốt hơn: dễ mua, dễ bán hơn.",
      vocab: [
        { word: "Specialize in", pos: "phr v", ipa: "/ˈspeʃəlaɪz ɪn/", meaning: "chuyên về" },
        { word: "Bond", pos: "n", ipa: "/bɑːnd/", meaning: "trái phiếu" },
        { word: "Liquidity", pos: "n", ipa: "/lɪˈkwɪdəti/", meaning: "thanh khoản (dễ mua bán)" },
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
          word: "Stock exchange",
          pos: "n",
          ipa: "/stɑːk ɪksˈtʃeɪndʒ/",
          meaning: "sàn giao dịch chứng khoán",
          example: "Her shares trade on the **stock exchange**.",
          image: M.hoseDay.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Listed",
          pos: "adj",
          ipa: "/ˈlɪstɪd/",
          meaning: "được niêm yết",
          example: "These stocks are now **listed** in Ho Chi Minh City.",
          image: M.hoseNight.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Price limit",
          pos: "n",
          ipa: "/praɪs ˈlɪmɪt/",
          meaning: "biên độ giá",
          example: "The daily **price limit** is 7%.",
          image: M.board.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Liquidity",
          pos: "n",
          ipa: "/lɪˈkwɪdəti/",
          meaning: "thanh khoản",
          example: "More buyers and sellers mean more **liquidity**.",
          image: M.charts.src,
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
      category: "STOCKS",
      location: "YOUR VIEW",
      headline: "Do you invest in stocks?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "DO YOU INVEST?", subtitle: "Tell us in the comments" },
      photos: [{ ...M.hoseNight, mode: "backdrop", dim: 0.4, zoom: "out" }],
      lines: [
        { text: "Do you **invest** in stocks?", size: "md", at: T.card.cues.question },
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
