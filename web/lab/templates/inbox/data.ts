// Template data: Inbox. Kiln Lane's customer mail, the orders it's about, and the replies the studio keeps ready.

// ── Types ─────────────────────────────────
export interface Mail {
  id: string;
  /** Who wrote it; the studio's own say "us". */
  from: "them" | "us";
  time: string;
  text: string[];
  /** A picture of the cracked mug came with it. */
  cracked?: boolean;
}

export interface Thread {
  id: string;
  name: string;
  subject: string;
  time: string;
  unread: boolean;
  done: boolean;
  /** The order it's about. */
  order?: string;
  mails: Mail[];
}

// ── Constants ─────────────────────────────
/** Who answers the studio's mail. */
export const ME = "Ines Ferreira";

export const SAVED: { label: string; text: string }[] = [
  {
    label: "Broken in the post",
    text: "I'm sorry it arrived like that. We'll send a new one tomorrow, and you don't need to return the broken one.",
  },
  {
    label: "Care",
    text: "All our glazes are safe in the dishwasher and the microwave. Let a piece from the fridge warm up before it goes in the oven.",
  },
  {
    label: "Class is full",
    text: "That class is full, but seats often open up the day before. I've put you on the waiting list and will write as soon as one does.",
  },
];

export const THREADS: Thread[] = [
  {
    id: "crack",
    name: "Nora Lindqvist",
    subject: "One mug arrived cracked",
    time: "11:42",
    unread: false,
    done: false,
    order: "1041",
    mails: [
      {
        id: "crack-1",
        from: "them",
        time: "Today, 11:42",
        cracked: true,
        text: [
          "Hello, my two mugs came yesterday. One is perfect, and the other has a crack from the rim down to the glaze line. The box looked fine from the outside.",
          "Could you send another one? They're a birthday present for Sunday.",
        ],
      },
    ],
  },
  {
    id: "glaze",
    name: "Daniel Osei",
    subject: "Can I still change the glaze?",
    time: "10:15",
    unread: true,
    done: false,
    order: "1057",
    mails: [
      {
        id: "glaze-1",
        from: "them",
        time: "Today, 10:15",
        text: ["I ordered the bowl in iron this morning. If it isn't packed yet, could I have it in oat instead?"],
      },
    ],
  },
  {
    id: "seat",
    name: "Priya Raman",
    subject: "One more seat on Saturday?",
    time: "Yesterday",
    unread: false,
    done: false,
    mails: [
      {
        id: "seat-1",
        from: "them",
        time: "Yesterday, 16:20",
        text: ["I booked First turns on Saturday, and now my sister wants to come too. Is there room for one more?"],
      },
      {
        id: "seat-2",
        from: "us",
        time: "Yesterday, 16:48",
        text: [
          "There's one seat left, and I'm holding it for your sister until tomorrow evening. What name should I put down?",
        ],
      },
      {
        id: "seat-3",
        from: "them",
        time: "Yesterday, 18:05",
        text: ["Wonderful, thank you. Her name is Anjali Raman."],
      },
    ],
  },
  {
    id: "cafe",
    name: "Hugo Martel",
    subject: "Bowls for a small café",
    time: "Mon",
    unread: false,
    done: false,
    order: "1047",
    mails: [
      {
        id: "cafe-1",
        from: "them",
        time: "Monday, 09:12",
        text: [
          "We bought two of your oat bowls to try, and they've held up well. We'd like 24 more for the café in January.",
          "Do you make that many at once, and is there a price for it?",
        ],
      },
    ],
  },
  {
    id: "care",
    name: "Aiko Tanabe",
    subject: "Are the plates dishwasher safe?",
    time: "Sun",
    unread: false,
    done: true,
    order: "1049",
    mails: [
      {
        id: "care-1",
        from: "them",
        time: "Sunday, 14:30",
        text: ["The plates are lovely. Can they go in the dishwasher?"],
      },
      {
        id: "care-2",
        from: "us",
        time: "Sunday, 15:02",
        text: ["They can, and in the microwave as well. Enjoy them."],
      },
    ],
  },
  {
    id: "thanks",
    name: "Carla Mendes",
    subject: "The vase is on my desk",
    time: "Nov 6",
    unread: false,
    done: true,
    order: "1048",
    mails: [
      {
        id: "thanks-1",
        from: "them",
        time: "Friday, 19:44",
        text: ["It came today and it's even better than the photo. Thank you for the note in the box."],
      },
    ],
  },
];
