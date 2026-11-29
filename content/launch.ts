// Source: tab 5 "SCOM Launching Process" (owners: Kemuel Balolong & Brandon Colico).
// Bullet points are verbatim from the manual; `draft` text expands them and needs review.

export type LaunchStep = {
  n: number;
  title: string;
  kicker: string;
  points: string[];
  draft: string[];
  accent: "green" | "pink" | "orange" | "yellow" | "blue";
};

export const launchOwner = "Kemuel Balolong & Brandon Colico";

export const launchSteps: LaunchStep[] = [
  {
    n: 1,
    title: "Spiritual Mapping",
    kicker: "Pray before you plan.",
    points: ["Identify the schools per area."],
    draft: [
      "List every high school, college and university within reach of your local church.",
      "Mark the schools where your CYNs already study or have friends: these are open doors.",
      "Assign intercessors to each school and pray over them by name before any visit.",
    ],
    accent: "green",
  },
  {
    n: 2,
    title: "Identify the Contact Person",
    kicker: "One student who opens the door.",
    points: [
      "The Contact Person should preferably already be a CYN.",
      "The Contact Person may also not be a JIL Bonafide Member.",
      "If not a JIL Bonafide Member, SCOM should be led by a Bonafide JIL Leader.",
      "The Contact Person may be solely for entry into the school and connection to teachers / principal.",
    ],
    draft: [
      "Look for a student with good standing, a teachable heart and friends across groups.",
      "Meet with them and their parents if they are a minor, and explain the vision of SCOM.",
    ],
    accent: "pink",
  },
  {
    n: 3,
    title: "Jericho March",
    kicker: "Walk it. Claim it.",
    points: ["Who is included?", "What happens?"],
    draft: [
      "Who: the local pastor or a CYN leader, the Contact Person and the SCOM core team.",
      "What: a prayer walk around the school grounds, inspired by Joshua 6, declaring the campus for the Lord and praying for students, teachers and administration.",
      "Walk respectfully and quietly, outside class hours, and follow school property rules.",
    ],
    accent: "orange",
  },
  {
    n: 4,
    title: "Contact Person Conducts a Survey",
    kicker: "Find the day that works.",
    points: ["The most free day for their friends.", "Location & time."],
    draft: [
      "A quick poll in group chats works: which lunch or after-school slot do most friends have free?",
      "Pick a visible, easy-to-find spot: a field, an empty classroom, a corner of the cafeteria.",
    ],
    accent: "yellow",
  },
  {
    n: 5,
    title: "Eligibility to Become an Official Club",
    kicker: "Every school is different.",
    points: ["Subjective: per school requirements.", "Meet the requirements of the club registration."],
    draft: [
      "Ask the student office for the club registration form, the minimum number of members and whether a teacher sponsor is required.",
      "Find a supportive teacher early. Their sponsorship often makes approval possible.",
    ],
    accent: "blue",
  },
  {
    n: 6,
    title: "Submit the Letter",
    kicker: "Ask with excellence.",
    points: [
      "If the letter is approved, proceed to the agreed day and time.",
      "If the letter is disapproved, SCOM can still operate in “underground” status.",
    ],
    draft: [
      "Keep the letter short and respectful: purpose of the club, proposed day, time and location, the teacher sponsor and a contact.",
      "Have your local pastor review it before submitting.",
    ],
    accent: "green",
  },
];

export const outcomes = {
  approved: {
    title: "Approved",
    body: "Proceed to the agreed day and time. Announce the first gathering, prepare food, and run the 30-minute program. Thank the school in writing.",
  },
  underground: {
    title: "Underground status",
    body: "No approval does not mean no SCOM. Meet informally where students already gather (outside, at lunch, or off campus nearby), never breaking school rules. Keep honoring the school, keep praying, and reapply next term.",
  },
};

export const strategies = {
  owner: "Kemuel Balolong & Brandon Colico",
  // Source: "SCOM Strategies" tab lists only the two prompts; answers are drafts.
  prompts: ["How to keep SCOM going", "What happens after?"],
  items: [
    { title: "Same time, same place", body: "Consistency builds trust. Students should know exactly when and where SCOM happens every week." },
    { title: "Follow up within 48 hours", body: "Message every first-timer. Know their name next week." },
    { title: "Raise student leaders", body: "Give students roles early: hosting games, announcements, social media. Ownership keeps SCOM alive after graduations." },
    { title: "Bridge to church", body: "Invite regulars to CYN gatherings and Sunday service. SCOM is the door, the church is the home." },
    { title: "Disciple, don't just gather", body: "Move the hungry ones into small-group Bible study and one-on-one mentoring." },
    { title: "Plan the handover", body: "Before your Contact Person graduates, train the next one. Never let a SCOM depend on one person." },
  ],
};
