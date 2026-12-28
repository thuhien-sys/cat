import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-28-aichat.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * Real photos from Wikimedia Commons, all CC0, so no credit line shows on screen (see
 * photos/aichat-2026-12-28/CREDITS.md): a woman texting, a man's hands on a phone in the dark,
 * hands with a phone and a coffee, a humanoid robot being programmed in a lab and a robot on show.
 */
const M = {
  texting: { src: "photos/aichat-2026-12-28/texting.jpg", credit: "", focus: "55% 40%" },
  man: { src: "photos/aichat-2026-12-28/man-phone.jpg", credit: "", focus: "50% 55%" },
  coffee: { src: "photos/aichat-2026-12-28/coffee-phone.jpg", credit: "", focus: "40% 50%" },
  lab: { src: "photos/aichat-2026-12-28/robot-lab.jpg", credit: "", focus: "50% 55%" },
  robot: { src: "photos/aichat-2026-12-28/robot.jpg", credit: "", focus: "50% 35%" },
} satisfies Record<string, Shot>;

/**
 * The fixed "Today News" opening (the owner's Canva design, see docs/FORMAT.md) over a blurred
 * photo of hands on a phone, with a chat on a phone from frame 0: the assistant greets you, you ask
 * about a loan, the assistant types, then a yellow banner drops in: "Bạn đang chat với AI",
 * and the avatar turns into a robot. A made-up bank app, no real bank's name.
 */
export const aichatHookOptions = {
  today: {
    style: "today",
    seconds: T.intro.cues.s2 + 0.2,
    shots: [{ src: "photos/aichat-2026-12-28/man-blur-portrait.jpg" }],
    tag: "Today News",
    date: { month: "December", day: 28, year: 2026 },
    title: "Talking\nto AI",
    teaser: "Chatbot: trợ lý ảo tự động trả lời. Ngân hàng phải báo ngay từ đầu khi người chat với bạn là AI, không phải nhân viên.",
    chat: {
      name: "Trợ lý ngân hàng",
      status: "Đang trực tuyến",
      messages: [
        { from: "bot", text: "Xin chào! Bạn cần hỗ trợ gì?", at: 0 },
        { from: "me", text: "Mình muốn hỏi về khoản vay mua nhà", at: 34 },
        { from: "bot", text: "Chào bạn, mình là trợ lý AI. Bạn cần vay bao nhiêu?", at: 88 },
      ],
      banner: { text: "Bạn đang chat với AI", sub: "Không phải nhân viên ngân hàng", at: 62 },
      badge: "AI",
    },
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * Banks and AI: Circular 53/2026/TT-NHNN of the State Bank of Vietnam (signed 30 September 2026,
 * in force 15 November 2026) on safety, risk management and conditions for AI systems in banking.
 * When AI replaces a person in direct contact, the bank must tell the customer from the start of
 * the session or chat. AI-made payments need a prior agreement (scope, limits, validity, the right
 * to end it), the bank must give tools to pause or revoke the AI's payment authority, and the daily
 * total may not exceed the bank's internal limit and 100 million dong for an individual (500
 * million for an organisation). Over 10 million dong per payment for an individual is high-risk.
 * Automated decisions must be explainable, and a person reviews them on complaint (LuatVietnam,
 * Vietstock, VietnamPlus, Thời báo Tài chính, Thời báo Ngân hàng, Oct–Dec 2026).
 */
export const aichat20261228: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Circular 53/2026/TT-NHNN",
  date: "December 28, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/aichat-2026-12-28-voice.wav",
  music: "audio/aichat-2026-12-28-music.wav",
  musicVolume: 0.1,
  tickers: [
    "Banks must tell you at the start of a chat when you are talking to AI",
    "AI can pay for you only with your prior agreement",
    "AI payments: up to 100 million dong a day for one person",
    "You can pause or cancel the AI's right to pay at any time",
    "Complain about an AI decision and a person must review it",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: aichatHookOptions.today,
      category: "DIGITAL BANKING",
      location: "NEW BANK RULE",
      headline: "Banks must say when you chat with AI",
      visual: {
        type: "title",
        kicker: "NEW BANK RULE",
        title: "AI MUST SAY SO",
        subtitle: "From the start of the chat",
      },
      photos: [
        { ...M.texting, until: T.intro.cues.s3 - 0.1, pan: 40 },
        { ...M.man, mode: "backdrop", at: T.intro.cues.s3 - 0.1, dim: 0.4, zoom: "out" },
      ],
      english:
        "When you **chat** with your bank online, the reply may come from AI, not a real person. Under a new rule from the State Bank, banks must tell you at the start of the chat that you are talking to AI. There are also new **limits** when AI moves your money.",
      vietnamese:
        "Khi bạn **nhắn tin** với ngân hàng trên mạng, câu trả lời có thể đến từ AI chứ không phải người thật. Theo quy định mới của Ngân hàng Nhà nước, ngân hàng phải báo ngay từ đầu cuộc trò chuyện rằng bạn đang nói chuyện với AI. Khi AI chuyển tiền giúp bạn cũng có **hạn mức** mới.",
      vocab: [
        { word: "Chatbot", pos: "n", ipa: "/ˈtʃætbɑːt/", meaning: "trợ lý ảo trả lời tự động" },
        { word: "Chat", pos: "v", ipa: "/tʃæt/", meaning: "nhắn tin, trò chuyện" },
        { word: "Limit", pos: "n", ipa: "/ˈlɪmɪt/", meaning: "hạn mức, giới hạn" },
      ],
    },
    {
      type: "news",
      seconds: T.which.seconds,
      voice: T.which.voice,
      category: "DIGITAL BANKING",
      location: "AI PAYMENTS",
      headline: "AI can pay only if you agree first",
      visual: {
        type: "title",
        kicker: "AI PAYMENTS",
        title: "100M DONG A DAY",
        subtitle: "Only if you agree first",
      },
      photos: [
        { ...M.coffee, until: T.which.cues.s3 - 0.1, pan: -40 },
        { ...M.texting, mode: "backdrop", at: T.which.cues.s3 - 0.1, dim: 0.42, zoom: "out" },
      ],
      english:
        "Can AI pay for you? Yes, but only if you **agree** first. The deal sets what AI can pay, the limits, and for how long. For one person, AI payments are **capped** at 100 million dong a day. And you can pause or **cancel** this permission at any time.",
      vietnamese:
        "AI có trả tiền giúp bạn được không? Được, nhưng bạn phải **đồng ý** trước. Thỏa thuận ghi rõ AI được trả khoản gì, hạn mức bao nhiêu, trong bao lâu. Với một người, AI chỉ được thanh toán **tối đa** 100 triệu đồng/ngày. Bạn có thể tạm dừng hoặc **hủy** quyền này bất cứ lúc nào.",
      vocab: [
        { word: "Agree", pos: "v", ipa: "/əˈɡriː/", meaning: "đồng ý" },
        { word: "Capped at", pos: "phr", ipa: "/kæpt æt/", meaning: "tối đa là, bị giới hạn ở" },
        { word: "Cancel", pos: "v", ipa: "/ˈkænsl/", meaning: "hủy" },
      ],
    },
    {
      type: "news",
      seconds: T.why.seconds,
      voice: T.why.voice,
      category: "DIGITAL BANKING",
      location: "YOUR RIGHTS",
      headline: "A person reviews AI decisions you complain about",
      visual: {
        type: "title",
        kicker: "YOUR RIGHTS",
        title: "A HUMAN CHECKS",
        subtitle: "If you complain",
      },
      photos: [
        { ...M.robot, until: T.why.cues.s2 - 0.1, pan: 40 },
        { ...M.lab, mode: "backdrop", at: T.why.cues.s2 - 0.1, dim: 0.42, zoom: "out" },
      ],
      english:
        "What if AI gets it wrong? The bank must be able to **explain** decisions made by AI. If you **complain**, a real person must **review** your case. The rule has been in force since November 15.",
      vietnamese:
        "Nếu AI làm sai thì sao? Ngân hàng phải **giải thích** được các quyết định do AI đưa ra. Nếu bạn **khiếu nại**, một người thật phải **xem xét lại** trường hợp của bạn. Quy định này có hiệu lực từ 15/11.",
      vocab: [
        { word: "Explain", pos: "v", ipa: "/ɪkˈspleɪn/", meaning: "giải thích" },
        { word: "Complain", pos: "v", ipa: "/kəmˈpleɪn/", meaning: "khiếu nại, phàn nàn" },
        { word: "Review", pos: "v", ipa: "/rɪˈvjuː/", meaning: "xem xét lại" },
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
          word: "Chatbot",
          pos: "n",
          ipa: "/ˈtʃætbɑːt/",
          meaning: "trợ lý ảo trả lời tự động",
          example: "The **chatbot** answered my question in seconds.",
          image: M.texting.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Authorize",
          pos: "v",
          ipa: "/ˈɔːθəraɪz/",
          meaning: "cho phép, ủy quyền",
          example: "I did not **authorize** this payment.",
          image: M.coffee.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Daily limit",
          pos: "n",
          ipa: "/ˈdeɪli ˈlɪmɪt/",
          meaning: "hạn mức mỗi ngày",
          example: "This card has a **daily limit**.",
          image: M.man.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Complaint",
          pos: "n",
          ipa: "/kəmˈpleɪnt/",
          meaning: "lời khiếu nại",
          example: "I made a **complaint** to my bank.",
          image: M.lab.src,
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
      category: "DIGITAL BANKING",
      location: "YOUR VIEW",
      headline: "Would you let AI pay your bills?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "AI PAYS?", subtitle: "Tell us in the comments" },
      photos: [{ ...M.texting, mode: "backdrop", dim: 0.4, zoom: "out" }],
      lines: [
        { text: "Would you let AI pay your **bills**?", size: "md", at: T.card.cues.question },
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
