import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-26-lez.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * Hàng Mã street, in Hoàn Kiếm (inside the zone), is the channel's own photo
 * (photos/wages-2026-12-15); the pump nozzles and the refinery are CC0 (photos/fuel-2026-12-17).
 * None shows a credit line. The map in the opening is drawn: a sketch of the centre round Hồ
 * Gươm, not a survey map.
 */
const M = {
  hangMa: { src: "photos/wages-2026-12-15/hang-ma-street.jpg", credit: "" },
  pump: { src: "photos/fuel-2026-12-17/pump-nozzle.jpg", credit: "" },
  refinery: { src: "photos/fuel-2026-12-17/refinery-night.jpg", credit: "" },
  flowers: { src: "photos/wages-2026-12-15/chrysanthemum-farm.jpg", credit: "" },
} satisfies Record<string, Shot>;

/**
 * Knowledge first (see "Định hướng kênh" in docs/FORMAT.md): the opening shows what a
 * low-emission zone is while the voice says it. The petrol bike is stopped on "only cleaner",
 * the electric one goes in on "go", the date lands on "From January first" and the zone grows on
 * "expands". The kicker says the term in plain Vietnamese.
 */
export const lezHookOptions = {
  zone: {
    style: "zone",
    seconds: T.intro.cues.s3 + 1.0,
    shots: [],
    kicker: "KHU HẠN CHẾ XE XẢ KHÓI",
    headline: "Low-emission\n**zone**",
    // A few frames before the start, so the first word is already landing on frame 0.
    textAt: -0.15,
    blocked: "PETROL",
    allowed: "ELECTRIC",
    stopAt: T.intro.cues.cleaner,
    passAt: T.intro.cues.go,
    date: { text: "TỪ 1/1/2027", at: T.intro.cues.s2 },
    growAt: T.intro.cues.expands - 0.1,
    areas: ["HOÀN KIẾM", "CỬA NAM"],
    zoneLabel: "VÙNG PHÁT THẢI THẤP",
    lake: "HỒ GƯƠM",
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * Hanoi's low-emission zone, 26 December 2026 (Tuổi Trẻ, VTV, VnExpress, CafeF, Thanh Niên,
 * 22 December 2026; Quyết định 3273/QĐ-UBND, 29 June 2026). The pilot began round Hoàn Kiếm on
 * 1 July 2026. Phase 2, 1 January to 31 December 2027, covers parts of Hoàn Kiếm and Cửa Nam
 * wards: about 3.6 km² and 137,000 people. Fossil-fuel motorbikes doing business through
 * ride-hailing apps may not operate in it; fossil-fuel cars must meet emission standard level 4
 * (QCVN 85:2025/BNNMT); fossil-fuel trucks over 3.5 tonnes are banned. Private motorbikes are
 * not banned in 2027. In 2028-2029 the zone is planned to cover all of Ring Road 1. Several
 * days of December 2026 had purple (very unhealthy) air quality readings in Hanoi.
 */
export const lez20261226: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Hanoi People's Committee",
  date: "December 26, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/lez-2026-12-26-voice.wav",
  music: "audio/lez-2026-12-26-music.wav",
  musicVolume: 0.1,
  tickers: [
    "From January 1, 2027, Hanoi's low-emission zone covers Hoan Kiem and Cua Nam",
    "About 3.6 square kilometres and 137,000 people",
    "Petrol ride-hailing motorbikes may not operate in the zone",
    "2028-2029: the zone is planned to cover all of Ring Road 1",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: lezHookOptions.zone,
      category: "CITY",
      location: "HANOI",
      headline: "Hanoi's clean-air zone gets bigger",
      visual: {
        type: "title",
        kicker: "FROM JANUARY 1, 2027",
        title: "LOW-EMISSION ZONE",
        subtitle: "Hoan Kiem & Cua Nam wards",
      },
      photos: [{ ...M.hangMa, mode: "backdrop", dim: 0.6, zoom: "out" }],
      english:
        "A **low-emission zone** is an area where only cleaner vehicles can go. From January 1, 2027, Hanoi's zone **expands**. It will cover Hoan Kiem and Cua Nam **wards**, in the heart of the city.",
      vietnamese:
        "**Vùng phát thải thấp** là khu vực chỉ cho xe ít gây ô nhiễm đi vào. Từ 1/1/2027, vùng này ở Hà Nội **mở rộng** ra **phường** Hoàn Kiếm và Cửa Nam, ngay trung tâm thành phố.",
      vocab: [
        { word: "Low-emission zone", pos: "n", ipa: "/loʊ ɪˈmɪʃn zoʊn/", meaning: "vùng phát thải thấp" },
        { word: "Expand", pos: "v", ipa: "/ɪkˈspænd/", meaning: "mở rộng" },
        { word: "Ward", pos: "n", ipa: "/wɔːrd/", meaning: "phường" },
      ],
    },
    {
      type: "news",
      seconds: T.who.seconds,
      voice: T.who.voice,
      category: "CITY",
      location: "WHO CAN'T GO IN?",
      headline: "Petrol ride-hailing bikes stay out",
      visual: {
        type: "versus",
        kicker: "FROM JANUARY 1",
        left: { name: "NOT ALLOWED", note: "Petrol ride-hailing bikes", color: "#d0202e", icon: "ban" },
        right: { name: "STILL ALLOWED", note: "Private bikes, for now", color: "#1f8a4c", icon: "check" },
      },
      photos: [
        { ...M.pump, until: T.who.cues.s1 + 0.3, pan: 40 },
        { ...M.hangMa, mode: "backdrop", at: T.who.cues.s1 + 0.3, dim: 0.8, zoom: "out" },
      ],
      english:
        "So, who can't get in? Petrol motorbikes that work for **ride-hailing** apps. Cars must meet **emission standard** level 4, and trucks over 3.5 tonnes are banned. Private motorbikes can still go in, **for now**.",
      vietnamese:
        "Vậy xe nào không được vào? Xe máy chạy xăng làm **xe công nghệ** (chở khách, giao hàng qua ứng dụng). Ô tô phải đạt **tiêu chuẩn khí thải** mức 4, xe tải trên 3,5 tấn bị cấm. Xe máy cá nhân **tạm thời** vẫn được vào.",
      vocab: [
        { word: "Ride-hailing", pos: "adj", ipa: "/ˈraɪd heɪlɪŋ/", meaning: "gọi xe công nghệ" },
        { word: "Emission standard", pos: "n", ipa: "/ɪˈmɪʃn ˈstændərd/", meaning: "tiêu chuẩn khí thải" },
        { word: "For now", pos: "phr", ipa: "/fər naʊ/", meaning: "tạm thời, trước mắt" },
      ],
    },
    {
      type: "news",
      seconds: T.why.seconds,
      voice: T.why.voice,
      category: "CITY",
      location: "WHY NOW?",
      headline: "Cleaner air, one zone at a time",
      visual: {
        type: "chain",
        kicker: "WHY NOW?",
        title: "HANOI'S AIR",
        items: [
          { label: "Air quality: purple days", direction: "down", at: T.why.cues.s1 + 2.2 },
          { label: "Traffic fumes add to the smog", direction: "up", at: T.why.cues.s2 + 0.4 },
          { label: "2028: all of Ring Road 1", direction: "up", at: T.why.cues.s3 + 0.6 },
        ],
      },
      photos: [
        { ...M.refinery, until: T.why.cues.s1 + 0.3, pan: -40 },
        { ...M.hangMa, mode: "backdrop", at: T.why.cues.s1 + 0.3, dim: 0.82, zoom: "out" },
      ],
      english:
        "Why now? On several days this December, Hanoi's **air quality** hit purple: very unhealthy. Traffic is a main source of the **smog**. By 2028, the zone may cover all of Ring Road 1. Ride for an app? It may be time to **go electric**.",
      vietnamese:
        "Vì sao? Nhiều ngày trong tháng 12 này, **chất lượng không khí** Hà Nội ở mức tím: rất có hại cho sức khỏe. Xe cộ là một nguồn chính gây **khói bụi**. Đến 2028, vùng này có thể phủ cả Vành đai 1. Chạy xe công nghệ? Có lẽ đã đến lúc **chuyển sang xe điện**.",
      vocab: [
        { word: "Air quality", pos: "n", ipa: "/er ˈkwɑːləti/", meaning: "chất lượng không khí" },
        { word: "Smog", pos: "n", ipa: "/smɑːɡ/", meaning: "khói bụi, sương khói ô nhiễm" },
        { word: "Go electric", pos: "phr", ipa: "/ɡoʊ ɪˈlektrɪk/", meaning: "chuyển sang xe điện" },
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
          word: "Low-emission zone",
          pos: "n",
          ipa: "/loʊ ɪˈmɪʃn zoʊn/",
          meaning: "vùng phát thải thấp",
          example: "Hanoi's **low-emission zone** is getting bigger.",
          image: M.hangMa.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Ride-hailing",
          pos: "adj",
          ipa: "/ˈraɪd heɪlɪŋ/",
          meaning: "gọi xe công nghệ",
          example: "He drives for a **ride-hailing** app.",
          image: M.pump.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "For now",
          pos: "phr",
          ipa: "/fər naʊ/",
          meaning: "tạm thời, trước mắt",
          example: "Private motorbikes can go in, **for now**.",
          image: M.hangMa.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Go electric",
          pos: "phr",
          ipa: "/ɡoʊ ɪˈlektrɪk/",
          meaning: "chuyển sang xe điện",
          example: "Many drivers plan to **go electric**.",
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
      category: "CITY",
      location: "YOUR VIEW",
      headline: "Would you go electric?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "GO ELECTRIC?", subtitle: "Tell us in the comments" },
      art: { icon: "plugZap", satellites: ["leaf", "wind", "zap"] },
      photos: [{ ...M.hangMa, mode: "backdrop", dim: 0.6, zoom: "out" }],
      lines: [
        { text: "Would you **go electric**?", size: "md", at: T.card.cues.question },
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
