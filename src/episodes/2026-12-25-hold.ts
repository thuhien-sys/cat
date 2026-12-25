import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-25-hold.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * The Tết photos are the channel's own (photos/wages-2026-12-15); Saigon and the motorbikes are
 * CC0 (photos/ai-2026-12-13/hcmc-saigon.jpg, photos/fuel-2026-12-17/saigon-motorbikes.jpg). None
 * shows a credit line. The banking app in the opening is drawn: no bank's name or logo.
 */
const M = {
  liXi: { src: "photos/wages-2026-12-15/li-xi.jpg", credit: "" },
  lanterns: { src: "photos/wages-2026-12-15/lantern-shop.jpg", credit: "" },
  hangMa: { src: "photos/wages-2026-12-15/hang-ma-street.jpg", credit: "" },
  flowers: { src: "photos/wages-2026-12-15/chrysanthemum-farm.jpg", credit: "" },
  saigon: { src: "photos/ai-2026-12-13/hcmc-saigon.jpg", credit: "" },
  motorbikes: { src: "photos/fuel-2026-12-17/saigon-motorbikes.jpg", credit: "" },
} satisfies Record<string, Shot>;

/**
 * Knowledge first (see "Định hướng kênh" in docs/FORMAT.md), in the order the channel owner set:
 * the whole screen is a banking app sending a large amount; the button is tapped as the voice
 * says "send", the screen locks on "puts", and "YOUR TRANSFER IS ON HOLD" pops in on "hold".
 * Then straight into the news.
 */
export const holdHookOptions = {
  hold: {
    style: "hold",
    seconds: T.intro.cues.hold + 1.5,
    shots: [],
    headline: "Your transfer\nis **on hold**",
    textAt: T.intro.cues.hold - 0.1,
    phone: {
      title: "Chuyển tiền",
      from: { label: "TỪ TÀI KHOẢN", account: "•••• 2468", balance: "Số dư 1.250.000.000 đ" },
      toLabel: "NGƯỜI NHẬN",
      to: "NGUYEN VAN AN",
      account: "Ngân hàng khác · •••• 8821",
      badge: "Người nhận mới",
      amountLabel: "SỐ TIỀN",
      amount: "500.000.000",
      unit: "đ",
      words: "Năm trăm triệu đồng",
      rows: [
        { label: "Nội dung", value: "Đặt cọc mua nhà" },
        { label: "Phí", value: "Miễn phí" },
      ],
      button: "CHUYỂN TIỀN",
      tapAt: T.intro.cues.send,
      lockAt: T.intro.cues.puts,
    },
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * Transfer limits with a waiting time, 25 December 2026. Under the State Bank of Vietnam's
 * Công văn 6190/NHNN-TT (July 2026), banks must let individual customers register a limit and a
 * waiting time (at least 24 hours) for domestic transfers on Internet and Mobile Banking, in place
 * by 1 March 2027. The wait applies when a transfer is at or above the limit and goes to an
 * account that has not received that much from the customer in the past year. Without a
 * registration the bank applies 400 million đồng and at least 24 hours. During the wait the
 * customer can ask the bank to stop the transfer (suspected fraud, or a change of mind); the
 * bank verifies the request. The aim is to curb fraud.
 */
export const hold20261225: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "State Bank of Vietnam",
  date: "December 25, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/hold-2026-12-25-voice.wav",
  music: "audio/hold-2026-12-25-music.wav",
  musicVolume: 0.1,
  tickers: [
    "From March 2027, banks must offer transfer limits with a waiting time",
    "Default: 400 million dong and at least 24 hours",
    "You can ask your bank to stop a transfer while it waits",
    "Change your limit only in your bank's official app",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: holdHookOptions.hold,
      category: "BANKING",
      location: "NEW RULE",
      headline: "Big transfers may wait 24 hours",
      visual: {
        type: "title",
        kicker: "NEW BANKING RULE",
        title: "TRANSFERS ON HOLD",
        subtitle: "From March 2027",
      },
      photos: [{ ...M.liXi, mode: "backdrop", dim: 0.62, zoom: "out" }],
      english:
        "You hit send, but your bank puts the money **on hold**: paused, not gone. From March 2027, Vietnam's banks must offer a new **safety feature** for online **transfers**.",
      vietnamese:
        "Bạn bấm gửi, nhưng ngân hàng **tạm giữ** khoản tiền: tiền chỉ tạm dừng, không mất. Từ tháng 3/2027, các ngân hàng Việt Nam phải có **tính năng an toàn** mới cho **giao dịch chuyển tiền** trực tuyến.",
      vocab: [
        { word: "On hold", pos: "phr", ipa: "/ɑːn hoʊld/", meaning: "tạm giữ, tạm dừng" },
        { word: "Safety feature", pos: "n", ipa: "/ˈseɪfti ˈfiːtʃər/", meaning: "tính năng an toàn" },
        { word: "Transfer", pos: "n", ipa: "/ˈtrænsfɜːr/", meaning: "giao dịch chuyển tiền" },
      ],
    },
    {
      type: "news",
      seconds: T.how.seconds,
      voice: T.how.voice,
      category: "BANKING",
      location: "HOW IT WORKS",
      headline: "You choose the limit and the wait",
      visual: {
        type: "flow",
        kicker: "HOW IT WORKS",
        title: "THE WAITING TIME",
        nodes: [
          { label: "You send", note: "Your limit or more", icon: "smartphone", at: T.how.cues.s1 + 0.3 },
          { label: "On hold", note: "24 hours or more", icon: "clock", at: T.how.cues.s1 + 1.6 },
          { label: "New recipient", note: "Not paid that much in a year", icon: "user", at: T.how.cues.s2 + 0.8 },
        ],
        arrows: ["waits", "then arrives"],
      },
      photos: [
        { ...M.lanterns, until: T.how.cues.s1 + 0.3, pan: 40 },
        { ...M.lanterns, mode: "backdrop", at: T.how.cues.s1 + 0.3, dim: 0.8, zoom: "out" },
      ],
      english:
        "You **set a limit** and a waiting time of at least 24 hours. Send that much to a new **recipient**, someone you haven't paid that much in the past year, and the money waits. No limit set? The **default** is 400 million dong and 24 hours.",
      vietnamese:
        "Bạn **đặt hạn mức** và thời gian chờ ít nhất 24 giờ. Chuyển từ mức đó trở lên cho **người nhận** mới (chưa từng nhận số tiền như vậy từ bạn trong 1 năm qua) thì tiền phải chờ. Không đăng ký? **Mặc định** là 400 triệu đồng và 24 giờ.",
      vocab: [
        { word: "Set a limit", pos: "phr", ipa: "/set ə ˈlɪmɪt/", meaning: "đặt hạn mức" },
        { word: "Recipient", pos: "n", ipa: "/rɪˈsɪpiənt/", meaning: "người nhận" },
        { word: "Default", pos: "n", ipa: "/dɪˈfɔːlt/", meaning: "mức mặc định" },
      ],
    },
    {
      type: "news",
      seconds: T.why.seconds,
      voice: T.why.voice,
      category: "BANKING",
      location: "WHY WAIT?",
      headline: "A pause that stops scams",
      visual: {
        type: "versus",
        kicker: "WHY WAIT?",
        left: { name: "NO WAIT", note: "Money gone in seconds", color: "#d0202e", icon: "zap" },
        right: { name: "24-HOUR WAIT", note: "Time to think twice", color: "#1f8a4c", icon: "shieldCheck" },
      },
      photos: [
        { ...M.hangMa, until: T.why.cues.s1 + 0.3, pan: -40 },
        { ...M.saigon, mode: "backdrop", at: T.why.cues.s1 + 0.3, dim: 0.78, zoom: "out" },
      ],
      english:
        "Why the wait? **Scammers** rush people, so they **fall for a scam** before they can think. A waiting time lets you **think twice** and ask your bank to stop the transfer. Tip: change your limit only in your bank's official app.",
      vietnamese:
        "Vì sao phải chờ? **Kẻ lừa đảo** luôn hối thúc, khiến người ta **bị lừa** trước khi kịp nghĩ. Thời gian chờ giúp bạn **suy nghĩ lại** và yêu cầu ngân hàng dừng giao dịch. Mẹo: chỉ đổi hạn mức trong ứng dụng chính thức của ngân hàng.",
      vocab: [
        { word: "Scammer", pos: "n", ipa: "/ˈskæmər/", meaning: "kẻ lừa đảo" },
        { word: "Fall for a scam", pos: "phr", ipa: "/fɔːl fər ə skæm/", meaning: "bị lừa" },
        { word: "Think twice", pos: "phr", ipa: "/θɪŋk twaɪs/", meaning: "suy nghĩ lại, cân nhắc kỹ" },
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
          word: "On hold",
          pos: "phr",
          ipa: "/ɑːn hoʊld/",
          meaning: "tạm giữ, tạm dừng",
          example: "Your transfer is **on hold**.",
          image: M.liXi.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Set a limit",
          pos: "phr",
          ipa: "/set ə ˈlɪmɪt/",
          meaning: "đặt hạn mức",
          example: "**Set a limit** in your bank app.",
          image: M.lanterns.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Think twice",
          pos: "phr",
          ipa: "/θɪŋk twaɪs/",
          meaning: "suy nghĩ lại, cân nhắc kỹ",
          example: "**Think twice** before you send money.",
          image: M.hangMa.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Fall for a scam",
          pos: "phr",
          ipa: "/fɔːl fər ə skæm/",
          meaning: "bị lừa",
          example: "Don't **fall for a scam**.",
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
      category: "BANKING",
      location: "YOUR VIEW",
      headline: "What limit would you set?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "YOUR LIMIT?", subtitle: "Tell us in the comments" },
      art: { icon: "smartphone", satellites: ["clock", "shieldCheck", "banknote"] },
      photos: [{ ...M.flowers, mode: "backdrop", dim: 0.62, zoom: "out" }],
      lines: [
        { text: "What **limit** would you set?", size: "md", at: T.card.cues.question },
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
