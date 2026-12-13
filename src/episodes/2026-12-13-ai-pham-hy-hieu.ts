import { Episode, TimelineItem } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-13-ai-pham-hy-hieu.timing";

// Career milestones as reported in the press (see the script's sources). Each scene shows
// the milestones read so far, so the timeline grows across scenes.
const CAREER: TimelineItem[] = [
  { year: "PhD", label: "Carnegie Mellon", note: "Computer science", icon: "graduationCap" },
  { year: "~5 yrs", label: "Google Brain", note: "Co-author of ENAS", icon: "brain" },
  { year: "2024", label: "xAI", note: "Reportedly on Grok-3", icon: "rocket" },
  { year: "2025", label: "OpenAI", note: "Technical staff", icon: "sparkles" },
  { year: "2026", label: "Vietnam", note: "Back home to recover", icon: "house" },
];

// Freely licensed photos from Wikimedia Commons; credits are shown on screen and listed in
// public/photos/ai-2026-12-13/CREDITS.md.
const P = (slug: string) => `photos/ai-2026-12-13/${slug}.jpg`;
const CREDIT = {
  racks: "Photo: Oleg Alexandrov / CC BY-SA 4.0 / Wikimedia Commons",
  cmu: "Photo: Cbaile19 / CC0 / Wikimedia Commons",
  google: "Photo: Dietmar Rabich / CC BY-SA 4.0 / Wikimedia Commons",
  musk: "Photo: U.S. Air Force, Trevor Cokley / Public domain / Wikimedia Commons",
  grok: "Logo: xAI / Public domain / Wikimedia Commons",
  sf: "Photo: Dietmar Rabich / CC BY-SA 4.0 / Wikimedia Commons",
  saigon: "Photo: lumoplank / CC0 / Wikimedia Commons",
  saigonBlue: "Photo: Radek Kucharski / CC BY 2.0 / Wikimedia Commons",
  datacenter: "Photo: BalticServers.com / CC BY-SA 3.0 / Wikimedia Commons",
  galileo: "Photo: CINECA / CC BY 2.0 / Wikimedia Commons",
};

/** The timeline with the first `count` milestones already shown and the next ones at the given times. */
const career = (shown: number, next: number[] = []) =>
  CAREER.map((item, i) => ({ ...item, at: i < shown ? 0 : next[i - shown] ?? 9999 }));

export const aiPhamHyHieu20261213: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "AI today",
  date: "December 13, 2026",
  // Narration in a stock Kokoro voice (af_heart) until the presenter sends a voice sample to
  // clone, sped up 1.1x. The timing module is generated with it, so scenes and cues follow the voice.
  audio: "audio/ai-2026-12-13-voice.wav",
  music: "audio/ai-2026-12-13-music.wav",
  musicVolume: 0.1,
  tickers: [
    "Phạm Hy Hiếu: Google Brain → xAI (2024) → OpenAI (2025)",
    "February 2026: left OpenAI citing burnout, returned to Vietnam",
    "“The intensive work came with a price.”",
    "His advice for Vietnam: invest strongly in AI computing power",
  ],
  scenes: [
    { type: "brand", seconds: T.open.seconds, voice: T.open.voice, kicker: "WELCOME TO", sloganAt: T.open.cues.slogan },
    {
      type: "news",
      seconds: T["1a"].seconds,
      voice: T["1a"].voice,
      opener: "breaking",
      openerText: "AI TODAY",
      category: "AI TODAY",
      location: "AI RACE",
      headline: "Behind every AI breakthrough",
      visual: { type: "title", kicker: "AI TODAY", title: "THE AI RACE", subtitle: "Faster than ever" },
      photos: [{ src: P("pleiades-racks"), mode: "backdrop", credit: CREDIT.racks, dim: 0.5, pan: 60 }],
      english:
        "Artificial intelligence is advancing at **breathtaking speed**. Every few months, **frontier AI labs** release more powerful models. But behind every **breakthrough** are people working at an intense pace.",
      vietnamese:
        "Trí tuệ nhân tạo đang phát triển với **tốc độ chóng mặt**. Cứ vài tháng, các **phòng thí nghiệm AI tiên phong** lại ra mắt những mô hình mạnh hơn. Nhưng đằng sau mỗi **bước đột phá** là những con người làm việc với cường độ rất cao.",
      vocab: [
        { word: "Frontier AI labs", pos: "n", ipa: "/ˈfrʌntɪr ˌeɪ ˈaɪ læbz/", meaning: "phòng thí nghiệm AI tiên phong" },
        { word: "Breakthrough", pos: "n", ipa: "/ˈbreɪkθruː/", meaning: "bước đột phá" },
      ],
    },
    {
      type: "news",
      seconds: T["1b"].seconds,
      voice: T["1b"].voice,
      category: "AI TODAY",
      location: "TODAY'S STORY",
      headline: "Phạm Hy Hiếu: Google Brain, xAI, OpenAI",
      visual: {
        type: "gallery",
        kicker: "TODAY'S STORY",
        title: "PHẠM HY HIẾU",
        items: [
          { src: P("google-sign"), label: "Google Brain", note: "Mountain View, California", at: T["1b"].cues.google, focus: "50% 45%" },
          { src: P("musk-colorado"), label: "xAI", note: "Elon Musk's AI company", at: T["1b"].cues.xai, focus: "50% 25%" },
          { src: P("sf-business-district"), label: "OpenAI", note: "San Francisco", at: T["1b"].cues.openai },
        ],
      },
      photoCredit: "Photos: Dietmar Rabich, CC BY-SA 4.0 · U.S. Air Force, public domain · Wikimedia Commons",
      english:
        "Today, let's look at the **AI race** through the story of Phạm Hy Hiếu, a Vietnamese **researcher** who has worked at Google Brain, xAI and OpenAI.",
      vietnamese:
        "Hôm nay, hãy cùng nhìn vào **cuộc đua AI** qua câu chuyện của Phạm Hy Hiếu, **nhà nghiên cứu** người Việt từng làm việc tại Google Brain, xAI và OpenAI.",
      vocab: [{ word: "Researcher", pos: "n", ipa: "/rɪˈsɜːrtʃər/", meaning: "nhà nghiên cứu" }],
    },
    {
      type: "news",
      seconds: T["2a"].seconds,
      voice: T["2a"].voice,
      category: "AI TODAY",
      location: "PROFILE",
      headline: "From Carnegie Mellon to Google Brain",
      visual: { type: "timeline", kicker: "CAREER", title: "PHẠM HY HIẾU", items: career(0, [T["2a"].cues.timeline + 0.2, T["2a"].cues.timeline + 0.8]) },
      photos: [
        {
          src: P("cmu-centre-ave"),
          until: T["2a"].cues.google,
          kicker: "PhD",
          caption: "Carnegie Mellon University · Pittsburgh",
          credit: CREDIT.cmu,
          pan: -60,
        },
        {
          src: P("google-sign"),
          until: T["2a"].cues.timeline,
          kicker: "GOOGLE BRAIN",
          caption: "Google · Mountain View, California",
          credit: CREDIT.google,
          focus: "50% 40%",
          pan: 50,
        },
        { src: P("google-sign"), mode: "backdrop", at: T["2a"].cues.timeline, credit: CREDIT.google, dim: 0.85, focus: "50% 40%" },
      ],
      english:
        "Phạm Hy Hiếu earned his **PhD** at Carnegie Mellon University and spent about five years at **Google Brain**. There, he **co-authored** ENAS, a well-known paper that made neural architecture search much more efficient. In simple terms, it helps AI design parts of its own **neural networks**.",
      vietnamese:
        "Phạm Hy Hiếu nhận bằng **tiến sĩ** tại Đại học Carnegie Mellon và làm việc khoảng 5 năm tại Google Brain. Tại đây, anh là **đồng tác giả** của ENAS, một công trình nổi tiếng giúp việc tìm kiếm kiến trúc mạng nơ-ron hiệu quả hơn nhiều. Nói đơn giản, đó là cách để AI tự thiết kế một phần **mạng nơ-ron** của chính nó.",
      vocab: [
        { word: "Co-author", pos: "v", ipa: "/koʊˈɔːθər/", meaning: "đồng tác giả" },
        { word: "Neural network", pos: "n", ipa: "/ˈnʊrəl ˈnetwɜːrk/", meaning: "mạng nơ-ron" },
      ],
    },
    {
      type: "news",
      seconds: T["2b"].seconds,
      voice: T["2b"].voice,
      category: "AI TODAY",
      location: "PROFILE",
      headline: "Joining Elon Musk's xAI",
      visual: { type: "timeline", kicker: "CAREER", title: "PHẠM HY HIẾU", items: career(2, [T["2b"].cues.timeline + 0.3]) },
      photos: [
        {
          src: P("musk-colorado"),
          until: T["2b"].cues.grok,
          kicker: "AUGUST 2024",
          caption: "xAI · Elon Musk's AI company",
          credit: CREDIT.musk,
          fit: "contain",
          focus: "80% 50%",
        },
        {
          src: P("grok-logo"),
          until: T["2b"].cues.timeline,
          credit: CREDIT.grok,
          fit: "contain",
        },
      ],
      english: "In August 2024, he joined Elon Musk's **xAI**, where he reportedly worked on the **Grok-3** model.",
      vietnamese: "Tháng 8/2024, anh gia nhập xAI của Elon Musk, nơi anh được cho là đã tham gia phát triển mô hình **Grok-3**.",
      vocab: [{ word: "Reportedly", pos: "adv", ipa: "/rɪˈpɔːrtɪdli/", meaning: "theo thông tin được đưa ra" }],
    },
    {
      type: "news",
      seconds: T["3a"].seconds,
      voice: T["3a"].voice,
      category: "AI TODAY",
      location: "PROFILE",
      headline: "From xAI to OpenAI",
      visual: { type: "timeline", kicker: "CAREER", title: "PHẠM HY HIẾU", items: career(3, [T["3a"].cues.timeline + 0.3, T["3a"].cues.leaving]) },
      photos: [
        {
          src: P("sf-business-district"),
          until: T["3a"].cues.timeline,
          kicker: "AUGUST 2025",
          caption: "OpenAI · San Francisco",
          credit: CREDIT.sf,
          pan: 70,
        },
        { src: P("sf-business-district"), mode: "backdrop", at: T["3a"].cues.timeline, credit: CREDIT.sf, dim: 0.8 },
      ],
      english:
        "In August 2025, he moved to OpenAI as a **member of technical staff**. Then, in late February 2026, he **announced** on X that he was leaving.",
      vietnamese:
        "Tháng 8/2025, anh chuyển sang OpenAI với vai trò **thành viên đội ngũ kỹ thuật**. Sau đó, vào cuối tháng 2/2026, anh **thông báo** trên mạng xã hội X rằng mình sẽ nghỉ việc.",
      vocab: [
        { word: "Member of technical staff", pos: "n", ipa: "/ˈmembər əv ˈteknɪkəl stæf/", meaning: "thành viên đội ngũ kỹ thuật" },
      ],
    },
    {
      type: "news",
      seconds: T["3b"].seconds,
      voice: T["3b"].voice,
      category: "AI TODAY",
      location: "BURNOUT",
      headline: "“The intensive work came with a price”",
      visual: {
        type: "quote",
        kicker: "IN HIS WORDS",
        text: "The intensive work came with a price.",
        source: "Phạm Hy Hiếu, on X · February 2026",
        at: T["3b"].cues.quote,
      },
      photos: [
        {
          src: P("saigon-blue-hour"),
          at: T["3b"].cues.vietnam,
          kicker: "2026",
          caption: "Back to Vietnam to recover",
          credit: CREDIT.saigonBlue,
          pan: -60,
        },
      ],
      english:
        "He called his time at OpenAI and xAI a “**once-in-a-lifetime** experience”, but added: “the intensive work came with a price.” He said he was **burned out** and would return to Vietnam with his family to **recover**.",
      vietnamese:
        "Anh gọi quãng thời gian ở OpenAI và xAI là “trải nghiệm **có một không hai**”, nhưng cũng chia sẻ: “công việc cường độ cao đã phải trả giá”. Anh cho biết mình bị **kiệt sức** và sẽ cùng gia đình trở về Việt Nam để **hồi phục**.",
      vocab: [
        { word: "Burned out", pos: "adj", ipa: "/bɜːrnd aʊt/", meaning: "kiệt sức" },
        { word: "Once-in-a-lifetime", pos: "adj", ipa: "/ˌwʌns ɪn ə ˈlaɪftaɪm/", meaning: "có một không hai" },
      ],
    },
    {
      type: "news",
      seconds: T["4"].seconds,
      voice: T["4"].voice,
      category: "AI TODAY",
      location: "THE HUMAN COST",
      headline: "Burnout in the AI industry",
      visual: {
        type: "chain",
        kicker: "THE HUMAN COST",
        title: "OF THE AI RACE",
        items: [
          { label: "Race to build more capable models", direction: "up", at: T["4"].cues.race },
          { label: "Pressure to deliver", direction: "up", at: T["4"].cues.pressure },
          { label: "Long working hours", direction: "up", at: T["4"].cues.hours },
          { label: "Risk of burnout", direction: "up", at: T["4"].cues.burnout },
        ],
      },
      photos: [{ src: P("baltic-datacenter"), mode: "backdrop", credit: CREDIT.datacenter, dim: 0.66, pan: 50 }],
      english:
        "His departure sparked a wide discussion about **burnout** in the AI industry. As companies race to build more capable models, researchers often face long hours and constant pressure. His story is a reminder that **mental health** matters, even at the **cutting edge** of technology.",
      vietnamese:
        "Việc anh rời đi đã làm dấy lên cuộc thảo luận rộng rãi về tình trạng **kiệt sức** trong ngành AI. Khi các công ty chạy đua xây dựng những mô hình mạnh hơn, các nhà nghiên cứu thường phải làm việc nhiều giờ và chịu áp lực liên tục. Câu chuyện của anh là lời nhắc rằng **sức khỏe tinh thần** rất quan trọng, ngay cả ở **tuyến đầu** công nghệ.",
      vocab: [
        { word: "Mental health", pos: "n", ipa: "/ˈmentl helθ/", meaning: "sức khỏe tinh thần" },
        { word: "Cutting edge", pos: "n", ipa: "/ˈkʌtɪŋ edʒ/", meaning: "tuyến đầu, mũi nhọn" },
      ],
    },
    {
      type: "news",
      seconds: T["5"].seconds,
      voice: T["5"].voice,
      category: "AI TODAY",
      location: "VIETNAM",
      headline: "Ideas for Vietnam's AI future",
      visual: {
        type: "title",
        kicker: "VIETNAM'S AI FUTURE",
        title: "COMPUTING POWER",
        subtitle: "His advice: invest strongly",
      },
      photos: [
        {
          src: P("hcmc-saigon"),
          until: T["5"].cues.compute,
          kicker: "VIETNAM",
          caption: "Ho Chi Minh City",
          credit: CREDIT.saigon,
          pan: 60,
        },
        { src: P("galileo-rack"), mode: "backdrop", at: T["5"].cues.compute, credit: CREDIT.galileo, dim: 0.5 },
      ],
      english:
        "Since leaving OpenAI, Phạm Hy Hiếu has shared ideas for Vietnam's AI future, including the need to **invest** strongly in AI **computing power**.",
      vietnamese:
        "Sau khi rời OpenAI, Phạm Hy Hiếu đã chia sẻ những ý tưởng cho tương lai AI của Việt Nam, trong đó có việc cần **đầu tư** mạnh vào **năng lực tính toán** cho AI.",
      vocab: [
        { word: "Computing power", pos: "n", ipa: "/kəmˈpjuːtɪŋ ˈpaʊər/", meaning: "năng lực tính toán" },
        { word: "Invest", pos: "v", ipa: "/ɪnˈvest/", meaning: "đầu tư" },
      ],
    },
    {
      type: "card",
      seconds: T["6"].seconds,
      voice: T["6"].voice,
      category: "AI TODAY",
      location: "YOUR VIEW",
      headline: "Is the AI race moving too fast?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "TOO FAST?", subtitle: "Share your thoughts in the comments" },
      photos: [{ src: P("saigon-blue-hour"), mode: "backdrop", credit: CREDIT.saigonBlue, dim: 0.62, zoom: "out" }],
      art: { icon: "question", satellites: ["users", "sparkles", "bell"] },
      lines: [{ text: "Is the **AI race** moving too fast?", size: "md", at: T["6"].cues.question }],
      keywordsTitle: "Today's words",
      keywords: [
        { word: "Breakthrough", meaning: "bước đột phá", at: T["6"].cues.words + 0.0 },
        { word: "Frontier AI labs", meaning: "phòng thí nghiệm AI tiên phong", at: T["6"].cues.words + 0.3 },
        { word: "Neural network", meaning: "mạng nơ-ron", at: T["6"].cues.words + 0.6 },
        { word: "Burned out", meaning: "kiệt sức", at: T["6"].cues.words + 0.9 },
        { word: "Mental health", meaning: "sức khỏe tinh thần", at: T["6"].cues.words + 1.2 },
        { word: "Computing power", meaning: "năng lực tính toán", at: T["6"].cues.words + 1.5 },
      ],
    },
    { type: "brand", seconds: T.close.seconds, voice: T.close.voice, kicker: "THANK YOU FOR WATCHING", sloganAt: T.close.cues.slogan },
  ],
};
