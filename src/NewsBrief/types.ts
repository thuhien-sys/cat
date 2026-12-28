import type { IconName } from "./Icons";
import type { FlagCode } from "./Flags";

export type Stat = {
  label: string;
  prefix?: string;
  value: number;
  decimals?: number;
  suffix?: string;
  change?: string;
  direction?: "up" | "down";
  note?: string;
  /** Seconds into the scene when the card appears, e.g. when the narrator reads it. */
  at?: number;
};

export type VocabItem = {
  word: string;
  pos?: string;
  ipa?: string;
  meaning: string;
};

/** What the news screen (top video area) shows under the lower third. */
export type ScreenVisual =
  | { type: "stats"; stats: Stat[] }
  | {
      type: "points";
      label: string;
      points: string[];
      /** Shown instead of the numbers. */
      icons?: IconName[];
      /** Seconds into the scene when each point appears. */
      pointsAt?: number[];
    }
  | ({ type: "triangle" } & TriangleSpec)
  | {
      /** Milestones left to right on a line that draws itself as each one is read out. */
      type: "timeline";
      kicker: string;
      title: string;
      items: TimelineItem[];
    }
  | {
      /** Up to three photo cards side by side, each popping in when read out. */
      type: "gallery";
      kicker: string;
      title: string;
      items: GalleryItem[];
    }
  | {
      /** A quotation revealed word by word, with its source. */
      type: "quote";
      kicker: string;
      text: string;
      source: string;
      at?: number;
    }
  | {
      /** Cause and effect, top to bottom: each step gets a rising or falling badge. */
      type: "chain";
      kicker: string;
      title: string;
      items: { label: string; direction: "up" | "down"; at?: number }[];
    }
  | {
      /** Purchasing power: the same money buys fewer goods once prices rise at `at`. */
      type: "basket";
      kicker: string;
      title: string;
      money: string;
      items: IconName[];
      lose: number;
      before: string;
      after: string;
      at?: number;
    }
  | {
      type: "title";
      kicker: string;
      title: string;
      subtitle?: string;
      direction?: "up" | "down";
    }
  | {
      type: "chips";
      kicker: string;
      title: string;
      /** Image in /public shown before the title, e.g. a bank's logo. */
      titleLogo?: string;
      /** `at`: seconds into the scene when the chip appears. */
      chips: { name: string; note?: string; at?: number }[];
    }
  | {
      /** Sample account numbers, one at a time, with their last `highlight` digits in gold. */
      type: "numbers";
      items: {
        label: string;
        digits: string;
        highlight: number;
        note?: string;
        at?: number;
      }[];
    }
  | {
      /** A web app window whose rows get approved one by one, beside a donut chart. */
      type: "dashboard";
      kicker: string;
      title: string;
      window: string;
      rows: { label: string; at?: number }[];
      donut?: { value: number; decimals?: number; label: string; at?: number };
      /** A search box that types `text` from `at` seconds into the scene. */
      search?: { text: string; at?: number };
      /** Badge once a row is done; defaults to "✓ Approved". */
      badge?: string;
    }
  | {
      /** A sample certificate whose fields type themselves in as they are read out. */
      type: "form";
      kicker: string;
      title: string;
      fields: { label: string; value: string; at?: number }[];
    }
  | {
      /** Two documents compared row by row: each row gets a match tick or a red flag. */
      type: "crosscheck";
      kicker: string;
      title: string;
      left: string;
      right: string;
      rows: { label: string; status?: "match" | "flag"; at?: number }[];
    }
  | {
      /** An illustrative ownership donut whose slices draw in, with a legend. */
      type: "ownership";
      kicker: string;
      title: string;
      center: string;
      slices: { label: string; value: number; at?: number }[];
    }
  | {
      /** A paper checklist: each item is ticked when read out, then an optional stamp lands. */
      type: "checklist";
      kicker: string;
      title: string;
      items: { label: string; note?: string; at?: number }[];
      stamp?: { text: string; at?: number };
    }
  | {
      /** A market price board: one row per price, each revealed when it is read out. */
      type: "board";
      kicker: string;
      title: string;
      rows: BoardRow[];
    }
  | {
      /** Two sides facing each other with a VS badge, e.g. two banks being compared. */
      type: "versus";
      kicker: string;
      left: VersusSide;
      right: VersusSide;
    }
  | {
      /** Nodes left to right joined by arrows, e.g. who pays whom. */
      type: "flow";
      kicker: string;
      title: string;
      nodes: { label: string; note?: string; icon: IconName; at?: number }[];
      /** Label under each arrow; arrows.length === nodes.length - 1. */
      arrows: string[];
    };

/** Illustration at the top right of the news screen: an animated icon, or a photo in /public. */
export type PhoneSpec = {
  /** App name in the header; replaced by `logo` (a file in /public) when given. */
  app: string;
  logo?: string;
  /** Header colour. */
  color?: string;
  rows: { label: string; amount?: string; at?: number }[];
  /** Notification that pops up at `at` seconds into the scene. */
  toast?: { text: string; at?: number };
};

/** Three linked ideas drawn as a triangle; each corner lights up at its time. */
export type TriangleSpec = {
  title?: string;
  nodes: [TriangleNode, TriangleNode, TriangleNode];
};
export type TriangleNode = { label: string; icon: IconName; at?: number };

/** A real photo on the news screen (a file under public/), with its credit line. */
export type PhotoShot = {
  /** A photo, or a short muted video clip (.mp4/.webm) that plays while it is on screen. */
  src: string;
  /** For a clip: seconds into the file where playback starts. */
  clipFrom?: number;
  /** For a clip: playback speed, e.g. 0.8 for slow motion. */
  rate?: number;
  /** "cut" (default) covers the graphic with a caption; "backdrop" sits dimmed behind it. */
  mode?: "cut" | "backdrop";
  /** Seconds into the scene; defaults to when the content starts. */
  at?: number;
  /** Seconds into the scene; defaults to the next shot's start, or the end of the scene. */
  until?: number;
  kicker?: string;
  caption?: string;
  /** e.g. "Photo: Jane Doe / CC BY-SA 4.0 / Wikimedia Commons". */
  credit: string;
  /** CSS object-position, e.g. "50% 30%" to keep a face in frame. */
  focus?: string;
  zoom?: "in" | "out";
  /** Horizontal drift in pixels across the shot. */
  pan?: number;
  /** Backdrop darkness, 0–1. */
  dim?: number;
  /** "contain" shows the whole image (e.g. a logo) on a blurred copy of itself. */
  fit?: "cover" | "contain";
};

/**
 * The opening hook: the headline figure in the middle of the whole frame, with photos
 * snapping in one by one around it and slowly circling it, before the news layout appears.
 */
export type Montage = {
  seconds: number;
  kicker: string;
  title: string;
  subtitle: string;
  direction?: "up" | "down";
  /** Blurred behind everything until the first photo snaps in. */
  background: string;
  /** Snapped in clockwise from the top, about three a second. */
  photos: { src: string; label: string; focus?: string; clipFrom?: number }[];
  /** One credit line for all the photos; leave out for the channel's own photos. */
  credit?: string;
};

/** One full-screen shot of a hook: a photo or a short muted clip. */
export type HookShot = {
  src: string;
  focus?: string;
  clipFrom?: number;
  /** "contain" for a cut-out graphic (a transparent PNG) rather than a full-frame photo. */
  fit?: "cover" | "contain";
};

type HookBase = {
  seconds: number;
  shots: HookShot[];
  /** One small credit line for all the shots; leave out for the channel's own photos. */
  credit?: string;
};

/** A figure, written as it should read: e.g. prefix "+", value 7.8, suffix "%", decimalMark ",". */
export type HookFigure = {
  prefix?: string;
  value: number;
  decimals?: number;
  suffix?: string;
  decimalMark?: "." | ",";
};

/**
 * The first seconds of an episode, over the whole frame, before the news layout appears. Each
 * style hooks the viewer differently, so episodes can take turns (see docs/FORMAT.md). Text
 * is the Vietnamese viewer's language: `**word**` is set on a yellow highlight, and `english`
 * is an optional small English line under it. Times are seconds into the hook.
 */
export type Hook =
  /** Hard cuts every `cutEvery` frames under a caption, then the headline figure slams in. */
  | (HookBase & {
      style: "flashcuts";
      text: string;
      english?: string;
      cutEvery?: number;
      reveal: {
        title: string;
        subtitle?: string;
        at: number;
        direction?: "up" | "down";
      };
    })
  /** A question typed word by word with its key part, written [[like this]], kept hidden. */
  | (HookBase & {
      style: "question";
      question: string;
      english?: string;
      revealAt?: number;
    })
  /** A figure rolling up over rapid cuts until it lands, with a shake, at `landAt`. */
  | (HookBase & {
      style: "counter";
      kicker: string;
      figure: HookFigure;
      /** Where the count starts, e.g. the old price for a figure that falls; defaults to 0. */
      from?: number;
      subtitle: string;
      english?: string;
      landAt: number;
    })
  /** Split screen, before above and after below, then the change slams onto the divider. */
  | (HookBase & {
      style: "versus";
      kicker: string;
      before: { label: string; value: string };
      after: { label: string; value: string; at?: number };
      change: { text: string; at?: number; direction?: "up" | "down" };
    })
  /** A claim to judge: the TRUE / FALSE selector flickers between the two and is left open. */
  | (HookBase & {
      style: "truefalse";
      statement: string;
      english?: string;
      labels?: { question: string; yes: string; no: string };
    })
  /**
   * A press moment such as a handshake: camera flashes and a murmuring crowd over the first
   * shot, then at `at` a big flash, the shot freezes and the headline stamps in between two
   * flags; an optional figure counts up under it.
   */
  | (HookBase & {
      style: "moment";
      at: number;
      headline: string;
      english?: string;
      flags?: [FlagCode, FlagCode];
      figure?: { kicker: string; value: HookFigure; note?: string; at: number };
      /**
       * For a cut-out graphic (`fit: "contain"`): a photo shown blurred behind it, and, to make
       * the two sides reach for each other, where the left and right parts end, as fractions of
       * the graphic's width at its top and bottom edges. Before the moment only those parts
       * show, sliding in from the sides; the whole graphic appears with the flash.
       */
      backdrop?: string;
      /** A small red tag under the channel name from the first frame, e.g. "MIAMI · 14/12/2026". */
      dateline?: string;
      /** A line in the headline's place until the moment, e.g. a question the headline answers. */
      teaser?: string;
      approach?: { left: [number, number]; right: [number, number] };
    })
  /**
   * A tear-off desk calendar: pages rip off one by one until `date`, each showing how many days
   * are left until `countdown.to`; captions change under it, then a ticket slides up over the
   * pad, its price lands and a stamp slams onto it.
   */
  | (HookBase & {
      style: "calendar";
      /** The last page, as YYYY-MM-DD. */
      date: string;
      /** How many pages tear off before it; defaults to 7. */
      tear?: number;
      /** e.g. { to: "2027-02-06", note: "Còn {n} ngày nữa là Tết" }; {n} counts down page by page. */
      countdown: { to: string; note: string };
      /** Captions in turn under the pad, each from `at` seconds; `**x**` highlights words. */
      lines: { text: string; english?: string; at: number }[];
      ticket?: CalendarTicket;
    })
  /**
   * A balance with the same thing on both pans and a price tag under each: the tags fill in,
   * then the beam drops to the dearer side and the difference slams in between them.
   */
  | (HookBase & {
      style: "scale";
      /** The cheaper pan, on the left. */
      left: ScalePan;
      /** The dearer pan, on the right; the beam drops this way at `tiltAt`. */
      right: ScalePan;
      tiltAt: number;
      /** Slams in between the tags just after the tilt, e.g. { kicker: "CHÊNH LỆCH", text: "GẦN 20 TRIỆU" }. */
      badge?: { kicker?: string; text: string; at: number };
      /** Captions in turn under the scale, each from `at` seconds; `**x**` highlights words. */
      lines: { text: string; english?: string; at: number }[];
    })
  /**
   * A calm, editorial opening: a sharp photo on the top half, a sentence-case headline that
   * builds line by line, and a shop receipt that prints itself; at `fix.at` a pen strikes one
   * figure and writes the new one beside it. One accent only, no shakes.
   */
  | (HookBase & {
      style: "receipt";
      /** shots[0] fills the top half and drifts in slowly. */
      kicker?: string;
      /** Headline lines, each appearing at `at`; `**x**` sets words in gold. */
      lines: { text: string; at: number }[];
      english?: { text: string; at: number }[];
      receipt: ReceiptSpec;
    })
  /**
   * Two halves facing each other, e.g. what a country sells (top) against what it buys
   * (bottom). shots[0] fills the top half; the bottom half is a drawn microchip on navy. Each
   * half has a bilingual label and a value that appears when read out; at `shiftAt` the seam
   * slides towards the smaller side and a badge lands on it. Calm: no shakes, a fade to leave.
   */
  | (HookBase & {
      style: "split";
      kicker?: string;
      /** Headline lines over the top of the photo, each appearing at `at`; `**x**` sets words in gold. */
      lines: { text: string; at: number }[];
      english?: { text: string; at: number }[];
      top: SplitHalf;
      bottom: SplitHalf;
      /** Which half turns out bigger: the seam moves away from it at `shiftAt`. */
      bigger: "top" | "bottom";
      shiftAt: number;
      badge?: { text: string; at: number };
    })
  /**
   * A phone lock screen: a bank alert for money arriving, then a call from an unknown number
   * whose words appear as speech bubbles, then at `phone.stopAt` the call is declined and the
   * screen dims while the headline's last line lands. Drawn, with a generic bank app: no real
   * bank's name or logo. Calm: no shakes, a fade to leave. `shots` is not used.
   */
  | (HookBase & {
      style: "notification";
      kicker?: string;
      /** Headline lines above the phone, each appearing at `at`; `**x**` sets words in gold. */
      lines: { text: string; at: number }[];
      english?: { text: string; at: number }[];
      phone: NotificationPhone;
    })
  /**
   * A drawn promotional poster for a deposit offer, big prize on top and small print at the
   * bottom. Generic: no real bank's name or logo. From the first stop the top of the poster
   * dims and a magnifying glass glides along the small print, resting on each stop while that
   * phrase is highlighted. Calm: no shakes, a fade to leave. `shots` is not used.
   */
  | (HookBase & {
      style: "fineprint";
      kicker?: string;
      /** Headline lines above the poster, each appearing at `at`; `**x**` sets words in gold. */
      lines: { text: string; at: number }[];
      english?: { text: string; at: number }[];
      poster: FinePrintPoster;
    })
  /**
   * Big type over a full photo, like the first hooks: a red kicker, an uppercase headline with
   * highlighted words and an English line, all readable from the first frame. A drawn,
   * unbranded drink glass fizzes below and a round price sticker slaps onto it at `sticker.at`,
   * then pulses at `sticker.pulseAt`; a question can replace the English line. Ends with the
   * usual zoom. shots[0] is the photo.
   */
  | (HookBase & {
      style: "sticker";
      kicker: string;
      /** `**x**` puts words on the yellow box. */
      headline: string;
      english?: { text: string; at: number }[];
      question?: { text: string; at: number };
      sticker: { top: string; value: string; at: number; pulseAt?: number };
    })
  /**
   * A huge amount written out in full. Big uppercase headline over a full photo, readable from
   * the first frame; under it the number in giant digits whose zeros pop in one by one from
   * `zeros.at`, then a red badge counts them. For a figure too big to picture (trillions of đồng).
   */
  | (HookBase & {
      style: "zeros";
      kicker: string;
      /** `\n` breaks a line; `**x**` puts words on the yellow box. */
      headline: string;
      english?: { text: string; at: number }[];
      question?: { text: string; at: number };
      zeros: { rows: string[]; unit: string; at: number; badge?: { text: string; at: number } };
    })
  /**
   * A situation the viewer knows, then the English phrase that names it. The whole screen is a
   * plain banking app (no bank's name or logo) with a large amount ready to send; the send button
   * is tapped at `tapAt`, the screen locks at `lockAt` (a padlock slams shut over the blurred
   * app), and at `textAt` the headline pops in big, e.g. "Your transfer is **on hold**". Then the
   * news starts. For news about a rule that changes something people do every day.
   */
  | (HookBase & {
      style: "hold";
      /** `\n` breaks a line; `**x**` puts words on the yellow box. */
      headline: string;
      textAt: number;
      phone: {
        title: string;
        /** The account the money leaves, with its balance. */
        from?: { label: string; account: string; balance: string };
        toLabel: string;
        /** The recipient's name, as the app shows it. */
        to: string;
        account: string;
        /** A tag beside the recipient, e.g. "Người nhận mới". */
        badge?: string;
        amountLabel: string;
        amount: string;
        unit: string;
        /** The amount in words, as banking apps show it under the figure. */
        words?: string;
        /** Detail rows under the amount, e.g. the message and the fee. */
        rows?: { label: string; value: string }[];
        button: string;
        tapAt: number;
        lockAt: number;
      };
    })
  /**
   * Money flying home: a dotted globe turns slowly towards Viet Nam while red envelopes fly in
   * along glowing arcs from where Vietnamese people live and work abroad, each one landing with a
   * pulse. The headline (an English phrase) pops in at `textAt` over the top of the frame. For
   * news about money or people crossing borders: remittances, exports, tourists, workers abroad.
   */
  | (HookBase & {
      style: "globe";
      kicker: string;
      /** `\n` breaks a line; `**x**` puts words on the yellow box. */
      headline: string;
      textAt: number;
      /** Where every arc lands, with the label shown once the first envelope arrives. */
      home: { lat: number; lon: number; label: string };
      /** Each arc flies from its place to home between `start` and `arrive` (seconds). */
      /** `nudge` moves the label [dx, dy] px, e.g. to keep two neighbours apart. */
      arcs: { label: string; lat: number; lon: number; start: number; arrive: number; nudge?: [number, number] }[];
      /** The globe's centre longitude turns from `from` to `to` over the hook, at latitude `lat`. */
      spin: { from: number; to: number; lat: number };
    })
  /**
   * A rule drawn on a map: a stylised night map of a city centre (a lake, streets, a river) where
   * a glowing zone boundary draws itself. A petrol motorbike puffing smoke rides up to the line
   * and is stopped (`stopAt`); an electric one glides through (`passAt`). At `dateAt` a date chip
   * pops in, and at `growAt` the zone grows to its new size and the area names appear. The
   * headline (an English term) sits above. For rules about where vehicles or people may go.
   */
  | (HookBase & {
      style: "zone";
      kicker: string;
      /** `\n` breaks a line; `**x**` puts words on the yellow box. */
      headline: string;
      textAt: number;
      /** English labels on the two motorbikes, e.g. "PETROL" and "ELECTRIC". */
      blocked: string;
      allowed: string;
      stopAt: number;
      passAt: number;
      date: { text: string; at: number };
      growAt: number;
      /** Names shown inside the grown zone, left to right. */
      areas: string[];
      /** Label on the zone's edge, e.g. its name in Vietnamese. */
      zoneLabel: string;
      /** The lake's name, under it. */
      lake: string;
    })
  /**
   * The fixed opening from the owner's Canva design: the channel name at the top, a yellow
   * "Today News" tag over a black date tag, today's English title in big yellow italics and a
   * short Vietnamese line under it on a golden panel. All of it is on screen from frame 0. The
   * background is `shots` (real photos, drifting slowly, one after another) or, for stories
   * about money flowing home, `globe`.
   */
  | (HookBase & {
      style: "today";
      tag: string;
      date: { month: string; day: number; year: number };
      /** English; `\n` breaks a line. */
      title: string;
      /** Vietnamese: what today's news is about, in two or three lines. */
      teaser: string;
      globe?: Omit<Extract<Hook, { style: "globe" }>, "style" | "seconds" | "shots" | "kicker" | "headline" | "textAt">;
      /** A paper form that slides in over the photo and is filled in, signed and stamped. */
      doc?: TodayDoc;
      /** A banking app on a phone over the photo: a counter runs up, warnings slide in, a status lands. */
      phone?: TodayPhone;
      /** A chat with a bank's assistant on a phone: messages come in, then a banner says it is AI. */
      chat?: TodayChat;
      /** A scanner screen over a real photo: a line sweeps down, finds items, a red verdict lands. */
      scan?: TodayScan;
    })
  /** The photo collage round the headline figure (the original hook). */
  | ({ style: "collage" } & Montage);

/**
 * A printed form for the "today" opening: it slides in over the photo, the pen fills in each
 * `value`, signs, and a red stamp lands on it. Everything on it is real paperwork, no people.
 */
export type TodayDoc = {
  /** Small centred lines at the top, e.g. the national motto. */
  header: string[];
  title: string;
  subtitle?: string;
  /** Printed labels on dotted lines; `value` is written in by hand, in blue ink. */
  fields: { label: string; value: string; big?: boolean }[];
  /** Over the signature, e.g. "Người vay". */
  signer: string;
  /** The red rubber stamp, e.g. "ĐÃ DUYỆT". */
  stamp: string;
  /** Frame the form starts to slide in. */
  enterAt: number;
};

/**
 * A phone with a banking app for the "today" opening, on screen from frame 0: the account card,
 * then a counter (e.g. days with no transactions) runs up, warning rows slide in in red, and a
 * padlock with a red status slams onto the screen. A made-up app: no real bank's name or logo.
 */
export type TodayPhone = {
  /** The app's screen title, e.g. "Tài khoản của tôi". */
  title: string;
  card: { label: string; number: string; balanceLabel: string; balance: string };
  /** The row under the card, e.g. "Giao dịch gần nhất" and "12/02/2024". */
  last: { label: string; value: string };
  /** The counter runs from 0 up to `to`, e.g. "Không có giao dịch", 1113, "ngày", "hơn 3 năm". */
  counter: { label: string; to: number; unit: string; note?: string };
  /** Red rows that slide in one by one after the counter. */
  warnings: string[];
  /** The red status at the end, e.g. "CÓ THỂ BỊ ĐÓNG". */
  status: string;
};

/**
 * A chat on a phone for the "today" opening, on screen from frame 0: the assistant's greeting,
 * your message typed in, the assistant typing, then a banner slides down saying you are talking to
 * AI and the assistant's avatar turns into a robot with an AI badge. A made-up bank app: no real
 * bank's name or logo.
 */
export type TodayChat = {
  /** The assistant's name in the header, e.g. "Trợ lý ngân hàng". */
  name: string;
  /** Under the name, e.g. "Đang trực tuyến". */
  status: string;
  /** In order. "bot" on the left, "me" on the right. A "me" message is typed into the input bar
   * first, a "bot" message comes after typing dots; `at` is the frame its bubble appears. */
  messages: { from: "bot" | "me"; text: string; at: number }[];
  /** Slides down over the top of the chat at frame `at`, e.g. "Bạn đang trò chuyện với AI". */
  banner: { text: string; sub?: string; at: number };
  /** Next to the name once the banner is down, e.g. "AI". */
  badge: string;
};

/**
 * A scanner screen for the "today" opening, e.g. goods checked at the border: a real photo,
 * tinted like a scan, a bright line sweeps down and boxes lock onto what it finds, rows of
 * details fill in under it, then a red verdict slams across the screen.
 */
export type TodayScan = {
  /** The real photo inside the screen, and the part of it to keep in view. */
  src: string;
  focus?: string;
  /** The screen's top bar, e.g. "KIỂM TRA HÀNG NHẬP KHẨU". */
  label: string;
  /** Boxes in % of the photo; each locks on when the line passes its top edge. */
  boxes: { x: number; y: number; w: number; h: number; tag: string }[];
  /** Rows under the photo, e.g. "Mặt hàng" / "Điện thoại di động"; `alert` rows are red. */
  rows: { label: string; value: string; alert?: boolean }[];
  /** The red verdict at the end, e.g. "CẤM NHẬP KHẨU", and a small line under it. */
  verdict: string;
  note?: string;
};

export type FinePrintPoster = {
  /** Small gold ribbon at the top right, e.g. "ƯU ĐÃI CUỐI NĂM". */
  ribbon: string;
  /** e.g. "GỬI TIẾT KIỆM", then the prize "TRÚNG CĂN HỘ", then the value "3 TỶ" and its unit. */
  lead: string;
  prize: string;
  value: string;
  unit?: string;
  perks: { icon: IconName; text: string }[];
  /** The small print, line by line; a segment with `markAt` is highlighted from that second. */
  fine: { text: string; markAt?: number }[][];
  /** Where the lens rests from `at`: a line of `fine`, and pixels from the small print's left edge. */
  stops: { line: number; x: number; at: number }[];
};

export type NotificationPhone = {
  time: string;
  date: string;
  alert: { app: string; title: string; amount: string; body: string; at: number };
  call?: { label: string; number: string; at: number };
  /** What the caller says, one bubble at a time. */
  bubbles?: { text: string; at: number }[];
  stopAt?: number;
};

/** One half of the split hook: e.g. label "XUẤT KHẨU · EXPORTS", value "624 tỷ USD" (number, then unit). */
export type SplitHalf = { label: string; value: string; at: number };

/** The receipt in the receipt hook; a row with `fix` is struck through and corrected at `fix.at`. */
export type ReceiptSpec = {
  at: number;
  title: string;
  tag?: string;
  /**
   * `fixLabel` replaces only the label's last word (e.g. the "8%" of "Thuế VAT 8%"), which gets
   * struck through in red pen; `fixValue` replaces the whole value.
   */
  rows: {
    label: string;
    value: string;
    total?: boolean;
    fixLabel?: string;
    fixValue?: string;
    /** Seconds when a pale marker sweeps behind the row, as the narrator reads it. */
    markAt?: number;
  }[];
  fix?: { at: number; note?: string };
  /** Small print under the receipt, from `at`. */
  footnote?: { text: string; at: number };
};

/** One pan of the scale hook: what sits on it and the price tag that fills in at `at`. */
export type ScalePan = {
  label: string;
  value: string;
  note?: string;
  at: number;
  /** Gold bars stacked on the pan; defaults to 3. */
  bars?: number;
};

/** A plane ticket for the calendar hook: a route, a price and an optional stamp. */
export type CalendarTicket = {
  at: number;
  title: string;
  from: { code: string; name: string };
  to: { code: string; name: string };
  label: string;
  /** A small word before the price, e.g. "hơn". */
  pricePrefix?: string;
  price: string;
  priceAt: number;
  stamp?: { text: string; at: number };
  /** Small print at the bottom, shown with the stamp, e.g. the figure the stamp compares with. */
  footnote?: string;
};

export type GalleryItem = {
  /** A photo or a short muted clip. */
  src: string;
  clipFrom?: number;
  label: string;
  note?: string;
  at?: number;
  focus?: string;
  fit?: "cover" | "contain";
};

export type TimelineItem = {
  year: string;
  label: string;
  note?: string;
  icon: IconName;
  at?: number;
};

export type BoardRow = {
  label: string;
  note?: string;
  icon: IconName;
  value: string;
  change?: string;
  direction?: "up" | "down";
  at?: number;
};

export type VersusSide = {
  name: string;
  note?: string;
  color: string;
  icon: IconName;
  logo?: string;
};

export type SceneArt =
  | { icon: IconName; satellites?: IconName[] }
  | { image: string }
  | { phone: PhoneSpec }
  /** A small organisation chart whose boxes appear top to bottom. */
  | { orgChart: { top: string; middle: string; bottom: [string, string] } }
  /** A generic identity card being scanned, then a verification badge. */
  | { idCard: { title: string; badge: string; badgeAt?: number } }
  /** Partners joining a central bank, with a counter. */
  | {
      network: { center: string; count: number; label: string; logo?: string };
    };

type SceneBase = {
  seconds: number;
  category: string;
  location: string;
  headline: string;
  visual: ScreenVisual;
  /**
   * "breaking" plays the BREAKING NEWS opener; "wipe" is a short transition; "none" shows the
   * content from the first frame (for a hook that has to land in the first seconds).
   */
  opener?: "breaking" | "wipe" | "none";
  /** Text on the "breaking" opener band; defaults to BREAKING NEWS. */
  openerText?: string;
  art?: SceneArt;
  /** Real photos for this scene, in order. */
  photos?: PhotoShot[];
  /** Credit line shown for the whole scene, e.g. for a gallery's photos. */
  photoCredit?: string;
  /** A fast photo montage over the whole frame for the scene's first seconds: the hook. */
  montage?: Montage;
  /** The opening hook over the whole frame, in one of several styles (replaces `montage`). */
  hook?: Hook;
  /**
   * Play only this slice of the episode's narration, `from`–`to` seconds into the file,
   * starting `at` seconds into the scene. When any scene has one, the narration is no
   * longer played straight through.
   */
  voice?: { from: number; to: number; at?: number };
};

/**
 * Text with **double asterisks** marks highlighted words (bold in the Vietnamese).
 * A newline starts a new line.
 */
export type NewsScene = SceneBase & {
  type: "news";
  /** Optional bold heading lines shown above each paragraph. */
  englishTitle?: string;
  vietnameseTitle?: string;
  english: string;
  vietnamese: string;
  vocab: VocabItem[];
};

export type VerbListScene = SceneBase & {
  type: "verbList";
  intro: string;
  title: string;
  /** `at`: seconds into the scene when the item appears. */
  items: {
    word: string;
    ipa: string;
    usage: string;
    example: string;
    at?: number;
  }[];
};

export type PatternScene = SceneBase & {
  type: "patterns";
  title: string;
  items: { pattern: string; meaning?: string; example: string; at?: number }[];
};

export type CardScene = SceneBase & {
  type: "card";
  /** `soft`: Vietnamese-style secondary text (regular weight, muted). */
  lines: {
    text: string;
    size?: "lg" | "md" | "sm";
    accent?: boolean;
    soft?: boolean;
    at?: number;
  }[];
  /** Optional word chips under the lines, e.g. a preview or recap of the episode's vocabulary. */
  keywordsTitle?: string;
  keywords?: { word: string; meaning?: string; at?: number }[];
  /** Optional triangle diagram under the lines. */
  triangle?: TriangleSpec;
};

/**
 * A full-screen branded opener or closer: the channel emblem, name and slogan, with no
 * news screen or text panel. `slogan` appears at `sloganAt` seconds.
 */
export type BrandScene = {
  type: "brand";
  seconds: number;
  kicker: string;
  sloganAt?: number;
  voice?: { from: number; to: number; at?: number };
};

/** One flashcard of the end-of-episode review: the English side first, then it flips over. */
export type ReviewCard = {
  word: string;
  pos?: string;
  ipa?: string;
  /** Vietnamese meaning, on the back. */
  meaning: string;
  /** English example on the back; **word** is highlighted. */
  example: string;
  /** Photo or clip on the front (a file in /public). */
  image?: string;
  focus?: string;
  /** Seconds into the scene when the card flies in, English side up. */
  at: number;
  /** Seconds into the scene when it flips over to the meaning. */
  flipAt: number;
};

/**
 * A full-screen quick review after the news: flashcards that fly in one by one, give the viewer
 * a beat to recall the meaning, then flip over to it with an example. Ends on a call to save.
 */
export type ReviewScene = {
  type: "review";
  seconds: number;
  kicker?: string;
  title?: string;
  cards: ReviewCard[];
  /** e.g. "Lưu video để ôn lại", shown from `at` seconds into the scene. */
  cta?: { text: string; at: number };
  /** One small credit line for the card photos. */
  credit?: string;
  voice?: { from: number; to: number; at?: number };
};

/**
 * Fill-in-the-blank question: blanks are written [[answer]] in `question`. The answers,
 * the Vietnamese and the vocabulary stay hidden until the reveal, after a countdown.
 */
export type QuizScene = Omit<SceneBase, "visual"> & {
  type: "quiz";
  number: number;
  total: number;
  question: string;
  vietnamese: string;
  vocab: VocabItem[];
  /** Seconds into the scene when the countdown starts. */
  countdownAt: number;
  /** Seconds into the scene when the answers appear; defaults to 5 seconds after the countdown starts. */
  revealAt?: number;
};

/** Scenes drawn as a news screen above a text panel. */
export type ScreenScene =
  | NewsScene
  | VerbListScene
  | PatternScene
  | CardScene
  | QuizScene;

/** One full-bleed shot of a story scene: a photo or a muted clip, from `at` seconds into the scene. */
export type StoryShot = {
  src: string;
  at: number;
  focus?: string;
  zoom?: "in" | "out";
  /** Horizontal drift in pixels across the shot. */
  pan?: number;
  clipFrom?: number;
};

/**
 * One caption, normally one sentence of the narration, from `at` seconds into the scene until
 * the next caption (or the scene) ends. `en` marks vocabulary with **double asterisks**.
 */
export type StoryLine = { en: string; vi: string; at: number };

/** A graphic in the middle of a story scene, from `at` until `until` (or the scene's end). */
export type StorySticker = { at: number; until?: number } & (
  | {
      /** A big figure that counts up, e.g. 31.7 with suffix "%". */
      type: "figure";
      kicker: string;
      prefix?: string;
      value: number;
      decimals?: number;
      suffix?: string;
      unit?: string;
      note?: string;
    }
  | {
      /** Goods flowing from one country to another, with a badge that lands on the route. */
      type: "route";
      from: string;
      to: string;
      label: string;
      note?: string;
      badge?: { text: string; at: number };
    }
  | {
      /** A signed document: a stamp lands on it at `stamp.at`, then an optional note. */
      type: "document";
      kicker: string;
      title: string;
      meta: string;
      stamp: { text: string; at: number };
      note?: { text: string; at: number };
    }
  | {
      /** A list that ticks itself off as each item is read out. */
      type: "checklist";
      kicker: string;
      items: { text: string; icon: IconName; at: number }[];
    }
  | {
      /** An unknown figure, e.g. "?%", with a badge saying why. */
      type: "unknown";
      kicker: string;
      value: string;
      badge: { text: string; at: number };
    }
  | {
      /** Progress towards a goal: the bar fills to `current` out of `goal`. */
      type: "goal";
      kicker: string;
      current: number;
      goal: number;
      unit: string;
      currentLabel: string;
      goalLabel: string;
    }
  | {
      /** The closing question to the viewer. */
      type: "question";
      kicker: string;
      text: string;
      english: string;
    }
);

/**
 * A full-screen "story" scene: a full-bleed photo cut on the narration, a big English caption
 * over its Vietnamese translation, a graphic in the middle, and a word tag for each new word.
 * A chapter label and a segmented progress bar at the top show where the viewer is.
 */
export type StoryScene = {
  type: "story";
  seconds: number;
  /** e.g. "THE DEAL"; numbered automatically. */
  chapter: string;
  /**
   * "panel" keeps the photo and stickers in the top half and puts the text in the classic
   * news panel below: English, Vietnamese and, in a column on the right, the vocabulary. Each
   * line is then a page of two or three lines that stays until the next. "captions" (the
   * default) lays the text over a full-frame photo.
   */
  layout?: "captions" | "panel";
  shots: StoryShot[];
  lines: StoryLine[];
  stickers?: StorySticker[];
  /** Each word's tag appears at `at` and stays until the next one, or the scene's end. */
  vocab?: (VocabItem & { at: number })[];
  /** The opening hook over the whole frame. */
  hook?: Hook;
  voice?: { from: number; to: number; at?: number };
};

export type Scene = ScreenScene | BrandScene | ReviewScene | StoryScene;

/** Scenes drawn over the whole frame, without the news screen and text panel. */
export const isFullScreen = (
  scene: Scene,
): scene is BrandScene | ReviewScene | StoryScene =>
  scene.type === "brand" || scene.type === "review" || scene.type === "story";

export type Episode = {
  channel: string;
  source: string;
  date: string;
  tickers: string[];
  /** Optional file in /public used as background footage for the news screen. */
  backgroundVideo?: string;
  /** Optional narration file in /public, played from the first frame. */
  audio?: string;
  /** Optional background music in /public, mixed under the narration. */
  music?: string;
  /** Music volume, 0–1; defaults to 0.1, which sits well below a normal narration. */
  musicVolume?: number;
  scenes: Scene[];
};
