import { Episode, Hook } from "../NewsBrief/types";
import { TIMING as T } from "./2026-12-27-loans.timing";

type Shot = { src: string; credit: string; focus?: string };

/**
 * Real photos from Wikimedia Commons, all CC0 or public domain, so no credit line shows on screen
 * (the owner asked for none on 27/12; see photos/loans-2026-12-27/CREDITS.md): students in áo dài
 * at Saigon University, the VNU University of Science gate in Hanoi, the VNU-HCM social sciences
 * hall, and generic photos of studying, a lecture hall and coins.
 */
const M = {
  aodai: { src: "photos/loans-2026-12-27/students-aodai.jpg", credit: "", focus: "66% 40%" },
  sign: { src: "photos/loans-2026-12-27/vnu-science-sign.jpg", credit: "", focus: "45% 60%" },
  hall: { src: "photos/loans-2026-12-27/vnu-hcm-hall.jpg", credit: "" },
  coins: { src: "photos/loans-2026-12-27/coins.jpg", credit: "", focus: "70% 50%" },
  library: { src: "photos/loans-2026-12-27/library-study.jpg", credit: "" },
  desk: { src: "photos/loans-2026-12-27/desk-study.jpg", credit: "", focus: "60% 50%" },
  outdoor: { src: "photos/loans-2026-12-27/outdoor-study.jpg", credit: "" },
  lecture: { src: "photos/loans-2026-12-27/lecture-hall.jpg", credit: "" },
} satisfies Record<string, Shot>;

/**
 * The fixed "Today News" opening (the owner's Canva design, see docs/FORMAT.md) over Vietnamese
 * students in white áo dài at Saigon University; a student loan form then slides in over them.
 */
export const loansHookOptions = {
  today: {
    style: "today",
    seconds: T.intro.cues.s2 + 0.2,
    shots: [{ src: "photos/loans-2026-12-27/outdoor-study.jpg", focus: "50% 50%" }],
    tag: "Today News",
    date: { month: "December", day: 27, year: 2026 },
    title: "Student\nloans",
    teaser: "Vay vốn sinh viên: mượn tiền đi học, học xong mới trả. Từ 1/1/2027, sinh viên khó khăn được vay tối đa 8 triệu/tháng.",
    // The owner wanted a moving scene of a student borrowing, with the loan form there from the
    // very start on another background (27/12): the form lies on a study table from frame 0, the
    // pen fills it in and signs, and the "approved" stamp lands.
    doc: {
      enterAt: 0,
      header: ["CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM", "Độc lập - Tự do - Hạnh phúc"],
      title: "GIẤY ĐỀ NGHỊ VAY VỐN",
      subtitle: "(Dành cho học sinh, sinh viên)",
      fields: [
        { label: "Mục đích vay:", value: "Học phí, sinh hoạt phí" },
        { label: "Số tiền đề nghị vay:", value: "8.000.000 đồng/tháng", big: true },
        { label: "Bắt đầu trả nợ:", value: "Sau khi ra trường" },
      ],
      signer: "Người vay",
      stamp: "ĐÃ DUYỆT",
    },
  },
} satisfies Partial<Record<Hook["style"], Hook>>;

/**
 * Student loans: Decision 50/2026/QĐ-TTg, signed 2 November 2026, in force 1 January 2027,
 * replacing Decisions 157/2007/QĐ-TTg and 05/2022/QĐ-TTg (VietnamPlus, Báo Văn hóa, Giáo dục
 * Việt Nam, VIR, Hà Tĩnh and Nghệ An provincial portals, November 2026). Students from struggling
 * families can borrow up to 8 million dong a month (was 4 million), for disbursements from
 * 1 January 2027. The Bank for Social Policies lends through the household; the household
 * representative signs; no collateral. No principal or interest is paid from the first
 * disbursement until the course ends. The rate equals the rate for loans to poor households;
 * overdue interest is 130% of the loan rate.
 */
export const loans20261227: Episode = {
  channel: "THE ECONOMIC ENGLISH BRIEF",
  source: "Decision 50/2026/QĐ-TTg",
  date: "December 27, 2026",
  // Kokoro af_heart at 1.2x.
  audio: "audio/loans-2026-12-27-voice.wav",
  music: "audio/loans-2026-12-27-music.wav",
  musicVolume: 0.1,
  tickers: [
    "From January 1, 2027, students from struggling families can borrow up to 8 million dong a month",
    "The old limit was 4 million dong a month",
    "Loans come from the Bank for Social Policies, through the household",
    "No collateral; repayment starts after the course ends",
    "Overdue interest: 130% of the normal rate",
  ],
  scenes: [
    {
      type: "news",
      seconds: T.intro.seconds,
      voice: T.intro.voice,
      opener: "none",
      hook: loansHookOptions.today,
      category: "STUDENTS",
      location: "FROM JAN 1, 2027",
      headline: "Students can borrow up to 8 million a month",
      visual: {
        type: "title",
        kicker: "FROM JAN 1, 2027",
        title: "UP TO 8M A MONTH",
        subtitle: "Double the old limit of 4 million",
      },
      photos: [
        { ...M.sign, until: T.intro.cues.s3 - 0.1, pan: 40 },
        { ...M.library, mode: "backdrop", at: T.intro.cues.s3 - 0.1, dim: 0.4, zoom: "out" },
      ],
      english:
        "A **student loan** is money you **borrow** to pay for school, and **pay back** later. From January 1, 2027, students from poor and struggling families in Vietnam can borrow up to 8 million dong a month: double the old limit of 4 million.",
      vietnamese:
        "**Vay vốn sinh viên** là **mượn** tiền để đi học, học xong mới **trả lại**. Từ 1/1/2027, học sinh, sinh viên có hoàn cảnh khó khăn được vay tối đa 8 triệu đồng mỗi tháng, gấp đôi mức cũ 4 triệu.",
      vocab: [
        { word: "Student loan", pos: "n", ipa: "/ˈstuːdnt loʊn/", meaning: "khoản vay sinh viên" },
        { word: "Borrow", pos: "v", ipa: "/ˈbɑːroʊ/", meaning: "vay, mượn" },
        { word: "Pay back", pos: "phr v", ipa: "/peɪ bæk/", meaning: "trả lại (tiền vay)" },
      ],
    },
    {
      type: "news",
      seconds: T.how.seconds,
      voice: T.how.voice,
      category: "STUDENTS",
      location: "HOW IT WORKS",
      headline: "The family borrows, no collateral",
      visual: {
        type: "title",
        kicker: "HOW IT WORKS",
        title: "FAMILY BORROWS",
        subtitle: "No collateral needed",
      },
      photos: [
        { ...M.coins, until: T.how.cues.s2 + 0.2, pan: -40 },
        { ...M.desk, mode: "backdrop", at: T.how.cues.s2 + 0.2, dim: 0.4, zoom: "out" },
      ],
      english:
        "How does it work? The loan comes from the Bank for Social Policies, a state bank that lends to poor families. The **household** borrows, and a parent or guardian signs. No **collateral** is needed. The new limit is for money **disbursed** from January 1.",
      vietnamese:
        "Vay thế nào? Tiền vay từ Ngân hàng Chính sách xã hội, ngân hàng nhà nước cho người nghèo vay. **Hộ gia đình** đứng ra vay, cha mẹ hoặc người giám hộ ký tên. Không cần **tài sản thế chấp**. Mức mới áp dụng cho tiền **giải ngân** từ 1/1/2027.",
      vocab: [
        { word: "Household", pos: "n", ipa: "/ˈhaʊshoʊld/", meaning: "hộ gia đình" },
        { word: "Collateral", pos: "n", ipa: "/kəˈlætərəl/", meaning: "tài sản thế chấp" },
        { word: "Disburse", pos: "v", ipa: "/dɪsˈbɜːrs/", meaning: "giải ngân (chuyển tiền vay)" },
      ],
    },
    {
      type: "news",
      seconds: T.repay.seconds,
      voice: T.repay.voice,
      category: "STUDENTS",
      location: "PAYING IT BACK",
      headline: "Pay back after the course ends",
      visual: {
        type: "title",
        kicker: "WHEN TO REPAY",
        title: "AFTER YOU STUDY",
        subtitle: "Late? 130% of the normal rate",
      },
      photos: [
        { ...M.lecture, until: T.repay.cues.s2 + 0.2, pan: 40 },
        { ...M.hall, mode: "backdrop", at: T.repay.cues.s2 + 0.2, dim: 0.42, zoom: "out" },
      ],
      english:
        "When do you pay it back? Not while you study: **repayment** starts only after the course ends. The **interest rate** is the same low rate as loans to poor families. But **overdue** payments cost more: 130% of the normal rate. Tip: borrow only what you need.",
      vietnamese:
        "Khi nào trả? Trong lúc học thì chưa phải trả: chỉ bắt đầu **trả nợ** sau khi học xong. **Lãi suất** thấp, bằng mức cho hộ nghèo vay. Nhưng trả **trễ hạn** thì lãi cao hơn: bằng 130% lãi thường. Mẹo: cần bao nhiêu, vay bấy nhiêu.",
      vocab: [
        { word: "Repayment", pos: "n", ipa: "/rɪˈpeɪmənt/", meaning: "việc trả nợ" },
        { word: "Interest rate", pos: "n", ipa: "/ˈɪntrəst reɪt/", meaning: "lãi suất" },
        { word: "Overdue", pos: "adj", ipa: "/ˌoʊvərˈduː/", meaning: "quá hạn, trễ hạn" },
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
          word: "Student loan",
          pos: "n",
          ipa: "/ˈstuːdnt loʊn/",
          meaning: "khoản vay sinh viên",
          example: "She took a **student loan** to pay her tuition.",
          image: M.library.src,
          at: T.review.cues.c1 - 0.35,
          flipAt: T.review.cues.f1 - 0.1,
        },
        {
          word: "Borrow",
          pos: "v",
          ipa: "/ˈbɑːroʊ/",
          meaning: "vay, mượn",
          example: "Students can **borrow** up to 8 million dong a month.",
          image: M.coins.src,
          at: T.review.cues.c2 - 0.35,
          flipAt: T.review.cues.f2 - 0.1,
        },
        {
          word: "Collateral",
          pos: "n",
          ipa: "/kəˈlætərəl/",
          meaning: "tài sản thế chấp",
          example: "No **collateral** is needed for this loan.",
          image: M.desk.src,
          at: T.review.cues.c3 - 0.35,
          flipAt: T.review.cues.f3 - 0.1,
        },
        {
          word: "Overdue",
          pos: "adj",
          ipa: "/ˌoʊvərˈduː/",
          meaning: "quá hạn, trễ hạn",
          example: "**Overdue** payments cost more.",
          image: M.lecture.src,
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
      category: "STUDENTS",
      location: "YOUR VIEW",
      headline: "Would you take a student loan?",
      visual: { type: "title", kicker: "YOUR VIEW", title: "BORROW OR NOT?", subtitle: "Tell us in the comments" },
      photos: [{ ...M.aodai, mode: "backdrop", dim: 0.4, zoom: "out" }],
      lines: [
        { text: "Would you take a **student\u00a0loan**?", size: "md", at: T.card.cues.question },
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
