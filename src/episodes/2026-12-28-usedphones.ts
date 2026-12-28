import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-28-usedphones.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * Real photos from Wikimedia Commons, all CC0, so no credit line shows on screen (see
 * photos/usedphones-2026-12-28/CREDITS.md): an old phone with a worn case, a container ship at
 * sea, shelves of old computers, a phone shop window that buys and sells, and circuit boards
 * sorted for recycling. No photo of a used-phone stall under CC0 was found.
 */
const M = {
  phone: { src: "photos/usedphones-2026-12-28/old-phone.jpg", credit: "", focus: "48% 50%" },
  ship: { src: "photos/usedphones-2026-12-28/ship.jpg", credit: "", focus: "30% 50%" },
  ewaste: { src: "photos/usedphones-2026-12-28/ewaste.jpg", credit: "", focus: "55% 45%" },
  shop: { src: "photos/usedphones-2026-12-28/repair-shop.jpg", credit: "", focus: "45% 60%" },
  parts: { src: "photos/usedphones-2026-12-28/parts.jpg", credit: "", focus: "62% 50%" },
} satisfies Record<string, Shot>;

/**
 * The fixed "Today News" opening (the owner's Canva design, see docs/FORMAT.md) over a blurred
 * container port, with a scanner screen from frame 0: a real photo of an old phone is scanned, a
 * box locks onto it, the rows say what it is, then "CẤM NHẬP KHẨU" slams across the screen.
 */
export const usedphonesHookOptions = {
  today: {
    style: "today",
    seconds: T.intro.cues.s2 + 0.2,
    shots: [{ src: "photos/usedphones-2026-12-28/containers-blur-portrait.jpg" }],
    tag: "Today News",
    date: { month: "December", day: 28, year: 2026 },
    title: "Used\nphones",
    teaser: "Điện thoại cũ: máy đã có người dùng trước. Từ 1/1/2027, Việt Nam cấm nhập khẩu điện thoại, máy tính cũ.",
    scan: {
      src: "photos/usedphones-2026-12-28/old-phone.jpg",
      focus: "50% 50%",
      label: "KIỂM TRA HÀNG NHẬP KHẨU",
      boxes: [{ x: 22, y: 9, w: 50, h: 84, tag: "ĐÃ QUA SỬ DỤNG" }],
      rows: [
        { label: "Mặt hàng", value: "Điện thoại di động" },
        { label: "Tình trạng", value: "Đã qua sử dụng", alert: true },
      ],
      verdict: "CẤM NHẬP KHẨU",
      note: "Từ 1/1/2027",
    },
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * Used phones: Circular 63/2026/TT-BKHCN of the Ministry of Science and Technology (signed 27
 * October 2026, in force 1 January 2027, replacing Circular 11/2018/TT-BTTTT) lists used digital
 * technology products banned from import: smartphones and telecom devices (HS 8517), computers
 * (8470, 8471), cameras, monitors and more, plus their used parts and accessories, and
 * refurbished goods under the listed codes. It covers imports only, not buying and selling used
 * devices already legally in Vietnam. Reasons given: not becoming a destination for old,
 * low-quality electronics and e-waste, data security, fire risk from worn batteries, technical
 * standards (Dân trí, VTV, CafeF, VietnamPlus, VOH, LuatVietnam, Tuổi Trẻ, Oct–Dec 2026).
 */
export const usedphones20261228: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Circular 63/2026/TT-BKHCN",
  date: "December 28, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/usedphones-2026-12-28-voice.wav",
  music: "audio/usedphones-2026-12-28-music.wav",
  musicVolume: 0.1,
  tickers: [
    "From January 1, 2027, Vietnam bans imports of used phones, computers and cameras",
    "Used parts and refurbished devices on the list are banned too",
    "Buying and selling used phones already in Vietnam is still allowed",
    "Reasons: e-waste, old batteries that can catch fire, data risks",
    "Buying a used phone? Ask where it came from and check the warranty",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: usedphonesHookOptions.today,
      category: "TRADE",
      location: "FROM JANUARY 1, 2027",
      headline: "Vietnam bans imports of used phones",
      visual: {
        type: "title",
        kicker: "FROM JANUARY 1, 2027",
        title: "IMPORT BAN",
        subtitle: "Used phones, computers, cameras",
      },
      photos: [
        { ...M.ship, until: T.intro.cues.s3 - 0.1, pan: 40 },
        { ...M.phone, mode: "backdrop", at: T.intro.cues.s3 - 0.1, dim: 0.42, zoom: "out" },
      ],
      english:
        "A **used** phone is one that someone has owned before. We also say **second-hand**. From January 1, Vietnam **bans** **imports** of used phones, computers, cameras and other digital devices. Used parts are banned too.",
      vietnamese:
        "Điện thoại **đã qua sử dụng** là máy đã có người dùng trước, còn gọi là **đồ cũ**. Từ 1/1, Việt Nam **cấm** **nhập khẩu** điện thoại, máy tính, máy ảnh và thiết bị số khác đã qua sử dụng. Linh kiện cũ cũng bị cấm.",
      vocab: [
        { word: "Second-hand", pos: "adj", ipa: "/ˌsekənd ˈhænd/", meaning: "đồ cũ, đã qua sử dụng" },
        { word: "Import", pos: "n/v", ipa: "/ˈɪmpɔːrt/", meaning: "nhập khẩu" },
        { word: "Ban", pos: "v", ipa: "/bæn/", meaning: "cấm" },
      ],
    },
    {
      type: "news",
      seconds: T.which.seconds,
      voice: T.which.voice,
      category: "TRADE",
      location: "WHAT CHANGES?",
      headline: "Selling used phones at home is still allowed",
      visual: {
        type: "title",
        kicker: "WHAT CHANGES?",
        title: "SELLING STILL OK",
        subtitle: "Used phones already in Vietnam",
      },
      photos: [
        { ...M.shop, until: T.which.cues.s3 - 0.1, pan: -40 },
        { ...M.phone, mode: "backdrop", at: T.which.cues.s3 - 0.1, dim: 0.42, zoom: "out" },
      ],
      english:
        "What changes? Shops can no longer bring in old phones or laptops from **abroad** to sell. **Refurbished** devices, old ones fixed up to look new, are on the list too. But buying and selling used phones already in Vietnam is still **allowed**.",
      vietnamese:
        "Thay đổi gì? Cửa hàng không được đưa điện thoại, laptop cũ từ **nước ngoài** về bán nữa. Máy **tân trang**, tức máy cũ được làm lại cho giống mới, cũng bị cấm. Nhưng mua bán điện thoại cũ đang có ở Việt Nam vẫn **được phép**.",
      vocab: [
        { word: "Abroad", pos: "adv", ipa: "/əˈbrɔːd/", meaning: "ở nước ngoài" },
        { word: "Refurbished", pos: "adj", ipa: "/ˌriːˈfɜːrbɪʃt/", meaning: "được tân trang" },
        { word: "Allowed", pos: "adj", ipa: "/əˈlaʊd/", meaning: "được phép" },
      ],
    },
    {
      type: "news",
      seconds: T.why.seconds,
      voice: T.why.voice,
      category: "TRADE",
      location: "WHY?",
      headline: "Old electronics, old batteries, data risks",
      visual: {
        type: "title",
        kicker: "WHY THE BAN?",
        title: "NO E-WASTE",
        subtitle: "Ask where a used phone came from",
      },
      photos: [
        { ...M.ewaste, until: T.why.cues.s2 - 0.1, pan: 40 },
        { ...M.parts, mode: "backdrop", at: T.why.cues.s2 - 0.1, dim: 0.42, zoom: "out" },
      ],
      english:
        "Why? The government does not want Vietnam to become a **dumping ground** for old electronics. Old **batteries** can catch fire, and old devices can put your data at risk. So if you buy a used phone, ask where it came from, and check the **warranty**.",
      vietnamese:
        "Vì sao? Nhà nước không muốn Việt Nam thành **bãi chứa** đồ điện tử cũ. **Pin** cũ có thể cháy nổ, máy cũ có thể làm lộ dữ liệu. Vì vậy, khi mua điện thoại cũ, hãy hỏi máy từ đâu ra và xem **bảo hành**.",
      vocab: [
        { word: "Dumping ground", pos: "n", ipa: "/ˈdʌmpɪŋ ɡraʊnd/", meaning: "bãi chứa (đồ bỏ đi)" },
        { word: "Battery", pos: "n", ipa: "/ˈbætəri/", meaning: "pin" },
        { word: "Warranty", pos: "n", ipa: "/ˈwɔːrənti/", meaning: "bảo hành" },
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
          word: "Second-hand",
          pos: "adj",
          ipa: "/ˌsekənd ˈhænd/",
          meaning: "đồ cũ, đã qua sử dụng",
          example: "I bought a **second-hand** laptop for school.",
          image: M.phone.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Import",
          pos: "v",
          ipa: "/ɪmˈpɔːrt/",
          meaning: "nhập khẩu",
          example: "The shop **imports** phones from Japan.",
          image: M.ship.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Ban",
          pos: "v",
          ipa: "/bæn/",
          meaning: "cấm",
          example: "The new rule **bans** used phone imports.",
          image: M.ewaste.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Refurbished",
          pos: "adj",
          ipa: "/ˌriːˈfɜːrbɪʃt/",
          meaning: "được tân trang",
          example: "This **refurbished** phone looks almost new.",
          image: M.shop.src,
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
      category: "TRADE",
      location: "YOUR VIEW",
      headline: "Would you buy a second-hand phone?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "NEW OR USED?", subtitle: "Tell us in the comments" },
      photos: [{ ...M.phone, mode: "backdrop", dim: 0.4, zoom: "out" }],
      lines: [
        { text: "Would you buy a **second-hand\u00a0phone**?", size: "md", at: T.card.cues.question },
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
