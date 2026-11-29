// Source: "SCOM Games" tab says only: choose games that highlight and connect to the Word of God,
// and give the host the topic in advance. The game list below is a DRAFT for the team to review.

export type Game = {
  name: string;
  minutes: number;
  group: string;
  energy: "Chill" | "Medium" | "High";
  materials: string;
  how: string;
  lesson: string;
  verse: string;
  theme: string;
};

export const gamesRules = [
  "Choose games that highlight and connect to the Word of God.",
  "The host (if different from the exhorter) should be given the topic in advance.",
];

export const games: Game[] = [
  { name: "Human Knot", minutes: 8, group: "8–12", energy: "High", materials: "None", how: "Everyone grabs two random hands across the circle, then the group untangles without letting go.", lesson: "We only get untangled together. The body of Christ needs every part.", verse: "1 Corinthians 12:12", theme: "Friendships" },
  { name: "Trust Walk", minutes: 10, group: "Pairs", energy: "Chill", materials: "Blindfolds", how: "One partner is blindfolded; the other guides them through a short course using only their voice.", lesson: "Faith is following a voice you trust when you can't see the path.", verse: "Proverbs 3:5–6", theme: "Jesus Christ" },
  { name: "Two Truths and a Lie", minutes: 8, group: "Any", energy: "Chill", materials: "None", how: "Each person shares three statements about themselves; the group guesses which one is false.", lesson: "Truth sets us free, and God knows the real you.", verse: "John 8:32", theme: "Character Development" },
  { name: "Broken Telephone", minutes: 6, group: "10+", energy: "Medium", materials: "None", how: "Whisper a sentence down a line. Compare the final version with the original.", lesson: "Messages get distorted. Go back to the source: God's Word.", verse: "2 Timothy 3:16", theme: "Word of God" },
  { name: "Tallest Tower", minutes: 10, group: "Teams of 4", energy: "Medium", materials: "Paper cups or spaghetti + marshmallows", how: "Teams race to build the tallest freestanding tower in five minutes.", lesson: "What you build on matters. Build your life on the Rock.", verse: "Matthew 7:24–25", theme: "Purpose" },
  { name: "Would You Rather", minutes: 6, group: "Any", energy: "Medium", materials: "Question list", how: "Read a choice; players move to the left or right side of the room.", lesson: "Every day is full of choices. Choose this day whom you will serve.", verse: "Joshua 24:15", theme: "Balanced Living" },
  { name: "Silent Line-Up", minutes: 6, group: "10+", energy: "Medium", materials: "None", how: "Without talking, line up by birthday. Then check how you did.", lesson: "Unity takes effort, patience and paying attention to each other.", verse: "Ephesians 4:3", theme: "Church Life" },
  { name: "Cup Stack Challenge", minutes: 8, group: "Pairs or teams", energy: "High", materials: "Plastic cups", how: "Stack and unstack a pyramid as fast as possible. Restart if it falls.", lesson: "Don't quit when it falls. Keep going.", verse: "Galatians 6:9", theme: "Overcoming Trials & Temptations" },
  { name: "Bible Charades", minutes: 10, group: "Teams", energy: "High", materials: "Cards with Bible stories", how: "Act out a Bible story without words while your team guesses.", lesson: "Use the story acted out as the entry to today's message.", verse: "Psalm 119:105", theme: "Word of God" },
  { name: "Name Tag Swap", minutes: 6, group: "Any", energy: "Chill", materials: "Name tags", how: "Write a label the world gives teens (busy, anxious, nerd). Swap for what God says (chosen, loved, new).", lesson: "Your identity is who God says you are.", verse: "2 Corinthians 5:17", theme: "Mental Health / Emotions" },
  { name: "Rock Paper Scissors Cheer Train", minutes: 6, group: "15+", energy: "High", materials: "None", how: "Losers become the cheer squad of whoever beat them, until two huge trains face off.", lesson: "Encourage one another. Be the loudest fan of others.", verse: "Hebrews 10:24", theme: "Friendships" },
  { name: "Minute Budget", minutes: 8, group: "Teams", energy: "Medium", materials: "Play money, item list", how: "Teams get a fake budget and must choose what to spend it on. Discuss priorities.", lesson: "Where your treasure is, there your heart will be.", verse: "Matthew 6:21", theme: "Money" },
];
