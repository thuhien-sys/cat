import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-27-dormant.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * Real photos from Wikimedia Commons, all CC0, so no credit line shows on screen (see
 * photos/dormant-2026-12-27/CREDITS.md): a hand at an ATM keypad (the machine maker's small logo
 * painted out), a hand holding a phone, a phone on a white table and a hooded "hacker".
 */
const M = {
  atm: { src: "photos/dormant-2026-12-27/atm.jpg", credit: "", focus: "45% 60%" },
  hand: { src: "photos/dormant-2026-12-27/phone-hand.jpg", credit: "", focus: "40% 40%" },
  table: { src: "photos/dormant-2026-12-27/phone-table.jpg", credit: "", focus: "55% 50%" },
  hacker: { src: "photos/dormant-2026-12-27/hacker.jpg", credit: "", focus: "60% 40%" },
} satisfies Record<string, Shot>;

/**
 * The fixed "Today News" opening (the owner's Canva design, see docs/FORMAT.md) over a blurred
 * ATM, with a banking app on a phone from frame 0: the last transaction was in November 2023, the
 * days with no transactions run up to 1,148, two red warnings slide in, then a padlock slams shut
 * over "CÓ THỂ BỊ ĐÓNG". A made-up app, no real bank's name.
 */
export const dormantHookOptions = {
  today: {
    style: "today",
    seconds: T.intro.cues.s2 + 0.2,
    shots: [{ src: "photos/dormant-2026-12-27/atm-blur-portrait.jpg" }],
    tag: "Today News",
    date: { month: "December", day: 27, year: 2026 },
    title: "Dormant\naccounts",
    teaser: "Tài khoản ngủ quên: tài khoản lâu không dùng. Từ 1/3/2027, ngân hàng được đóng tài khoản 3 năm không giao dịch.",
    phone: {
      title: "Tài khoản của tôi",
      card: { label: "TÀI KHOẢN THANH TOÁN", number: "•••• •••• 2019", balanceLabel: "Số dư", balance: "1.250.000 đ" },
      last: { label: "Giao dịch gần nhất", value: "05/11/2023" },
      counter: { label: "Không có giao dịch", to: 1148, unit: "ngày", note: "hơn 3 năm" },
      warnings: ["Giấy tờ tùy thân đã hết hạn", "Chưa xác thực sinh trắc học"],
      status: "CÓ THỂ BỊ ĐÓNG",
    },
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * Dormant accounts: Decree 436/2026/NĐ-CP (issued 5 December 2026, in force 1 March 2027),
 * amending Decree 52/2024/NĐ-CP on cashless payments (Thời báo Tài chính, Thị trường Tài chính
 * Tiền tệ, An ninh Thủ đô, LuatVietnam, Vietnam News, December 2026). Without a prior agreement,
 * a bank may close a payment account with no transactions for 3 years or more AND either the
 * account-opening documents have expired or the customer has not completed biometric
 * verification. It is not automatic and banks are not required to close every such account; the
 * remaining balance is kept for and returned to its rightful owner. The aim is to curb fraud:
 * unused accounts are bought or rented to move stolen money.
 */
export const dormant20261227: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Decree 436/2026/NĐ-CP",
  date: "December 27, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/dormant-2026-12-27-voice.wav",
  music: "audio/dormant-2026-12-27-music.wav",
  musicVolume: 0.1,
  tickers: [
    "From March 1, 2027, banks may close accounts with no transactions for 3 years or more",
    "Only if ID papers have expired or biometric verification is not done",
    "Closing is not automatic; the balance still belongs to the owner",
    "Scammers buy or rent unused accounts to move stolen money",
    "Check old accounts: update your ID, scan your face, or close them",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: dormantHookOptions.today,
      category: "BANKING",
      location: "FROM MARCH 1, 2027",
      headline: "Banks may close long-unused accounts",
      visual: {
        type: "title",
        kicker: "FROM MARCH 1, 2027",
        title: "UNUSED 3+ YEARS",
        subtitle: "The bank may close the account",
      },
      photos: [
        { ...M.hand, until: T.intro.cues.s3 - 0.1, pan: 40 },
        { ...M.atm, mode: "backdrop", at: T.intro.cues.s3 - 0.1, dim: 0.4, zoom: "out" },
      ],
      english:
        "A **dormant account** is a bank account nobody has used for a long time. From March 1, 2027, banks in Vietnam can **close** accounts with no **transactions** for 3 years or more. But only in two cases.",
      vietnamese:
        "**Tài khoản ngủ quên** là tài khoản ngân hàng lâu không ai dùng. Từ 1/3/2027, ngân hàng được **đóng** tài khoản không có **giao dịch** từ 3 năm trở lên. Nhưng chỉ trong 2 trường hợp.",
      vocab: [
        { word: "Dormant account", pos: "n", ipa: "/ˈdɔːrmənt əˈkaʊnt/", meaning: "tài khoản ngủ quên (lâu không dùng)" },
        { word: "Close", pos: "v", ipa: "/kloʊz/", meaning: "đóng" },
        { word: "Transaction", pos: "n", ipa: "/trænˈzækʃn/", meaning: "giao dịch" },
      ],
    },
    {
      type: "news",
      seconds: T.which.seconds,
      voice: T.which.voice,
      category: "BANKING",
      location: "WHICH ACCOUNTS?",
      headline: "Not automatic: the money is still yours",
      visual: {
        type: "title",
        kicker: "WHICH ACCOUNTS?",
        title: "NOT AUTOMATIC",
        subtitle: "The money left is still yours",
      },
      photos: [
        { ...M.atm, until: T.which.cues.s3 - 0.1, pan: -40 },
        { ...M.table, mode: "backdrop", at: T.which.cues.s3 - 0.1, dim: 0.42, zoom: "out" },
      ],
      english:
        "Which accounts? First, no transactions for at least 3 years. Second, your ID papers on file have **expired**, or you have not finished **biometric verification**. It is not automatic, and the **balance** left in the account is still yours.",
      vietnamese:
        "Tài khoản nào? Thứ nhất, không có giao dịch ít nhất 3 năm. Thứ hai, giấy tờ tùy thân lưu ở ngân hàng đã **hết hạn**, hoặc bạn chưa **xác thực sinh trắc học**. Việc đóng không tự động, và **số dư** còn lại vẫn là tiền của bạn.",
      vocab: [
        { word: "Expired", pos: "adj", ipa: "/ɪkˈspaɪərd/", meaning: "hết hạn" },
        { word: "Biometric verification", pos: "n", ipa: "/ˌbaɪoʊˈmetrɪk ˌverɪfɪˈkeɪʃn/", meaning: "xác thực sinh trắc học" },
        { word: "Balance", pos: "n", ipa: "/ˈbæləns/", meaning: "số dư" },
      ],
    },
    {
      type: "news",
      seconds: T.why.seconds,
      voice: T.why.voice,
      category: "BANKING",
      location: "WHAT TO DO",
      headline: "Check the accounts you rarely use",
      visual: {
        type: "title",
        kicker: "WHAT TO DO",
        title: "UPDATE OR CLOSE",
        subtitle: "Scammers use old accounts",
      },
      photos: [
        { ...M.hacker, until: T.why.cues.s2 + 0.2, pan: 40 },
        { ...M.hand, mode: "backdrop", at: T.why.cues.s2 + 0.2, dim: 0.42, zoom: "out" },
      ],
      english:
        "Why now? **Scammers** often buy or **rent** old, unused accounts to move stolen money. So check the accounts you rarely use. **Update** your ID and scan your face in the bank app, or close the accounts you don't need.",
      vietnamese:
        "Vì sao? **Kẻ lừa đảo** hay mua hoặc **thuê** tài khoản cũ bỏ không để chuyển tiền lừa được. Vì vậy, hãy kiểm tra các tài khoản ít dùng. **Cập nhật** giấy tờ và quét khuôn mặt trong ứng dụng ngân hàng, hoặc đóng tài khoản không cần nữa.",
      vocab: [
        { word: "Scammer", pos: "n", ipa: "/ˈskæmər/", meaning: "kẻ lừa đảo" },
        { word: "Rent", pos: "v", ipa: "/rent/", meaning: "thuê" },
        { word: "Update", pos: "v", ipa: "/ʌpˈdeɪt/", meaning: "cập nhật" },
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
          word: "Dormant account",
          pos: "n",
          ipa: "/ˈdɔːrmənt əˈkaʊnt/",
          meaning: "tài khoản ngủ quên",
          example: "I found a **dormant account** from my student days.",
          image: M.atm.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Transaction",
          pos: "n",
          ipa: "/trænˈzækʃn/",
          meaning: "giao dịch",
          example: "There was no **transaction** for three years.",
          image: M.hand.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Biometric verification",
          pos: "n",
          ipa: "/ˌbaɪoʊˈmetrɪk ˌverɪfɪˈkeɪʃn/",
          meaning: "xác thực sinh trắc học",
          example: "Finish **biometric verification** in your bank app.",
          image: M.table.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Close an account",
          pos: "phr",
          ipa: "/kloʊz ən əˈkaʊnt/",
          meaning: "đóng tài khoản",
          example: "I want to **close an account** I don't use.",
          image: M.atm.src,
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
      headline: "Do you have an account you never use?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "OLD ACCOUNTS?", subtitle: "Tell us in the comments" },
      photos: [{ ...M.table, mode: "backdrop", dim: 0.4, zoom: "out" }],
      lines: [
        { text: "Do you have an account you **never\u00a0use**?", size: "md", at: T.card.cues.question },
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
