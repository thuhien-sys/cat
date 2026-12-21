import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-21-scam.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * The lì xì, lantern and Hàng Mã photos are the channel's own (photos/wages-2026-12-15); the
 * Saigon photos are CC0 (photos/ai-2026-12-13/hcmc-saigon.jpg and
 * photos/fuel-2026-12-17/saigon-motorbikes.jpg). None shows a credit line.
 */
const M = {
  liXi: { src: "photos/wages-2026-12-15/li-xi.jpg", credit: "" },
  lanterns: { src: "photos/wages-2026-12-15/lantern-shop.jpg", credit: "" },
  hangMa: { src: "photos/wages-2026-12-15/hang-ma-street.jpg", credit: "" },
  saigon: { src: "photos/ai-2026-12-13/hcmc-saigon.jpg", credit: "" },
  motorbikes: { src: "photos/fuel-2026-12-17/saigon-motorbikes.jpg", credit: "" },
} satisfies Record<string, Shot>;

/**
 * The opening: a drawn phone. It buzzes with a bank alert for +5,000,000 VND from a generic bank
 * app (no real bank's name or logo), then an unknown number calls and the caller's words appear
 * as bubbles; on "Stop" the call is declined, the screen dims and "Đừng vội chuyển lại." lands.
 * The account number and phone number are placeholders with hidden digits. Earlier hooks:
 * flashcuts (Dec 15), truefalse and moment (Dec 16), versus and counter (Dec 17), question and
 * calendar (Dec 18), scale and receipt (Dec 20), split (Dec 21).
 */
export const scamHookOptions = {
  notification: {
    style: "notification",
    seconds: T.intro.cues.s5 + 0.2,
    shots: [],
    kicker: "CẢNH BÁO · TRƯỚC TẾT",
    lines: [
      // Already in place on the first frame, so the opening frame reads as a cover.
      { text: "Tiền lạ vào tài khoản?", at: -0.5 },
      { text: "**Đừng vội chuyển lại.**", at: T.intro.cues.s4 },
    ],
    english: [
      { text: "Money you weren't expecting?", at: -0.3 },
      { text: "A stranger calls…", at: T.intro.cues.s1 },
      { text: "“Sorry, I sent that by mistake.”", at: T.intro.cues.s2 },
      { text: "“Please send it back to this account.”", at: T.intro.cues.s3 },
      { text: "Stop. It could be a scam.", at: T.intro.cues.s4 },
    ],
    phone: {
      time: "21:04",
      date: "Thứ Hai, 21 tháng 12",
      alert: {
        app: "Ngân hàng",
        title: "Biến động số dư",
        amount: "+5.000.000 VND",
        body: "TK ••••6789 · ND: chuyen tien",
        at: T.intro.cues.s0,
      },
      call: { label: "Số lạ đang gọi…", number: "09•• ••• 482", at: T.intro.cues.calls - 0.3 },
      bubbles: [
        { text: "Xin lỗi, mình chuyển nhầm…", at: T.intro.cues.s2 },
        { text: "Chuyển lại giúp mình vào số 1902 •••• 5521 nhé.", at: T.intro.cues.s3 },
      ],
      stopAt: T.intro.cues.s4,
    },
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * "Money sent by mistake" scams, 21 December 2026. Through December, police in Hà Nội, Đà Nẵng
 * and elsewhere have warned: scammers transfer money into a stranger's account, then call or
 * text to say it was a mistake and ask for it back to a different account or by QR code,
 * sometimes saying their own account was locked (e.g. for not being linked to VNeID). The money
 * may come from other victims. Police advice: do not spend, withdraw or forward money you don't
 * recognise; contact your bank through its official hotline, app or counter and return it the
 * bank's way; knowingly keeping money sent by mistake can be prosecuted.
 */
export const scam20261221: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Banking safety",
  date: "December 21, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/scam-2026-12-21-voice.wav",
  music: "audio/scam-2026-12-21-music.wav",
  musicVolume: 0.1,
  tickers: [
    "Police warn of 'money sent by mistake' scams before Tết",
    "Don't spend, withdraw or forward money you don't recognize",
    "Return it only through your bank's official channels",
    "Never pay an account or scan a QR code a stranger gives you",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: scamHookOptions.notification,
      category: "BANKING",
      location: "SCAM ALERT",
      headline: "Money sent 'by mistake'? It could be a scam",
      visual: {
        type: "title",
        kicker: "SCAM ALERT · BEFORE TẾT",
        title: "SENT “BY MISTAKE”?",
        subtitle: "Don't send it back to a stranger",
      },
      photos: [{ ...M.liXi, mode: "backdrop", dim: 0.62, zoom: "out" }],
      english:
        "Your phone buzzes: 5 million dong just landed in your account. Then a **stranger** calls: “Sorry, I sent that by **mistake**. Please send it back.” Stop. It could be a **scam**. Police are warning about it before Tết.",
      vietnamese:
        "Điện thoại rung: 5 triệu đồng vừa vào tài khoản. Rồi một **người lạ** gọi: “Xin lỗi, mình chuyển **nhầm**. Bạn chuyển lại giúp nhé.” Dừng lại. Đó có thể là **lừa đảo**. Công an đang cảnh báo trước Tết.",
      vocab: [
        { word: "Stranger", pos: "n", ipa: "/ˈstreɪndʒər/", meaning: "người lạ" },
        { word: "Mistake", pos: "n", ipa: "/mɪˈsteɪk/", meaning: "sự nhầm lẫn" },
        { word: "Scam", pos: "n", ipa: "/skæm/", meaning: "trò lừa đảo" },
      ],
    },
    {
      type: "news",
      seconds: T.why.seconds,
      voice: T.why.voice,
      category: "BANKING",
      location: "HOW IT WORKS",
      headline: "Send it back to a different account? A red flag",
      visual: {
        type: "flow",
        kicker: "THE TRICK",
        title: "HOW IT WORKS",
        nodes: [
          { label: "Scammer", note: "Sends money", icon: "user", at: T.why.cues.s1 + 0.3 },
          { label: "You", note: "Asked to pay back", icon: "smartphone", at: T.why.cues.s2 + 0.3 },
          { label: "Another account", note: "Or a QR code", icon: "alert", at: T.why.cues.qr + 0.2 },
        ],
        arrows: ["“by mistake”", "you pay"],
      },
      photos: [
        { ...M.motorbikes, until: T.why.cues.s1 + 0.3, pan: 40 },
        { ...M.motorbikes, mode: "backdrop", at: T.why.cues.s1 + 0.3, dim: 0.78, zoom: "out" },
      ],
      english:
        "First, scammers **transfer** money into your account. Then they ask for it back, but to a different account or through a QR code. Some say their account is **locked**. The money may be **stolen**.",
      vietnamese:
        "Đầu tiên, kẻ gian **chuyển** tiền vào tài khoản của bạn. Sau đó chúng đòi lại, nhưng vào một tài khoản khác hoặc qua mã QR. Có kẻ nói tài khoản của mình bị **khóa**. Số tiền đó có thể là tiền **bị đánh cắp**.",
      vocab: [
        { word: "Transfer", pos: "v", ipa: "/trænsˈfɜːr/", meaning: "chuyển (tiền)" },
        { word: "Locked", pos: "adj", ipa: "/lɑːkt/", meaning: "bị khóa" },
        { word: "Stolen", pos: "adj", ipa: "/ˈstoʊlən/", meaning: "bị đánh cắp" },
      ],
    },
    {
      type: "news",
      seconds: T.you.seconds,
      voice: T.you.voice,
      category: "BANKING",
      location: "WHAT TO DO",
      headline: "Three steps if money lands by mistake",
      visual: {
        type: "checklist",
        kicker: "IF IT HAPPENS TO YOU",
        title: "3 SAFE STEPS",
        items: [
          { label: "Don't spend or withdraw it", at: T.you.cues.s1 + 0.3 },
          { label: "Don't send it where a caller says", at: T.you.cues.s2 + 0.3 },
          { label: "Call your bank's official hotline", at: T.you.cues.s3 + 0.3 },
        ],
        stamp: { text: "STAY SAFE", at: T.you.cues.s4 + 0.6 },
      },
      photos: [
        { ...M.saigon, until: T.you.cues.s1 + 0.3, pan: -40 },
        { ...M.saigon, mode: "backdrop", at: T.you.cues.s1 + 0.3, dim: 0.78, zoom: "out" },
      ],
      english:
        "One: don't spend or **withdraw** it. Two: don't send it where a caller tells you. Three: call your bank's official **hotline** and let the bank return it. Keeping it can get you in **legal** trouble.",
      vietnamese:
        "Một: đừng tiêu hay **rút** số tiền đó. Hai: đừng chuyển theo lời người gọi. Ba: gọi **đường dây nóng** chính thức của ngân hàng để ngân hàng hoàn trả. Cố giữ tiền chuyển nhầm có thể gặp rắc rối **pháp lý**.",
      vocab: [
        { word: "Withdraw", pos: "v", ipa: "/wɪðˈdrɔː/", meaning: "rút (tiền)" },
        { word: "Hotline", pos: "n", ipa: "/ˈhɑːtlaɪn/", meaning: "đường dây nóng" },
        { word: "Legal", pos: "adj", ipa: "/ˈliːɡl/", meaning: "(thuộc) pháp lý" },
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
          word: "Scam",
          pos: "n",
          ipa: "/skæm/",
          meaning: "trò lừa đảo",
          example: "Money sent by mistake can be a **scam**.",
          image: M.liXi.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Transfer",
          pos: "v",
          ipa: "/trænsˈfɜːr/",
          meaning: "chuyển (tiền)",
          example: "Scammers **transfer** money to you first.",
          image: M.motorbikes.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Withdraw",
          pos: "v",
          ipa: "/wɪðˈdrɔː/",
          meaning: "rút (tiền)",
          example: "Don't **withdraw** money that isn't yours.",
          image: M.saigon.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Hotline",
          pos: "n",
          ipa: "/ˈhɑːtlaɪn/",
          meaning: "đường dây nóng",
          example: "Call your bank's official **hotline**.",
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
      headline: "Share this with your parents",
      visual: { type: "title", kicker: "YOUR VIEW", title: "HAS THIS HAPPENED TO YOU?", subtitle: "Tell us in the comments" },
      art: { icon: "smartphone", satellites: ["alert", "shieldCheck", "users"] },
      photos: [{ ...M.hangMa, mode: "backdrop", dim: 0.62, zoom: "out" }],
      lines: [
        { text: "Has this ever **happened** to you?", size: "md", at: T.card.cues.question },
        { text: "Share this video with your **parents**.", size: "md", at: T.card.cues.options },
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
