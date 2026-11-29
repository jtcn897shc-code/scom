// Source: tab 7 "SCOM Core Team" (owners: Russellee Santos & Michelle Naynes) and tab 9 "SCOM Ethics"
// (owners: Ferdinand La Torre & Ptr. Josh). Role names and ethics are verbatim; responsibilities are DRAFT.

export const teamOwner = "Russellee Santos & Michelle Naynes";
export const ethicsOwner = "Ferdinand La Torre & Ptr. Josh Palisoc";

export const teamRule =
  "The SCOM Team should be approved by the Local Church Pastor and should be evaluated for character and morality.";

export const roles = [
  { role: "Contact Heads", duties: ["Main link between the school, teachers and the local church", "Leads planning and keeps the weekly schedule", "Reports to the local pastor"] },
  { role: "Students", duties: ["Invite friends and open doors on campus", "Run the survey for day, time and location", "Grow into future Contact Heads"] },
  { role: "CYN Leaders Core", duties: ["Provide spiritual covering and mentoring", "Disciple students who respond", "Ensure SCOM is led by a Bonafide JIL leader"] },
  { role: "Attendance", duties: ["Track names and contacts every week", "Flag first-timers for follow-up", "Feed numbers into SCOM reporting"] },
  { role: "Exhorter", duties: ["Shares the 10-minute Word", "Knows the Prayer of Acceptance and Repentance", "Shares the full gospel with testimony"] },
  { role: "Games", duties: ["Prepares a game tied to the topic", "Gets the topic from the exhorter in advance", "Keeps energy high and inclusive"] },
  { role: "Announcements", duties: ["Shares upcoming SCOMs, CYN and church events", "Keeps it short, clear and on time"] },
  { role: "Social", duties: ["Posts recaps and reminders using the SCOM brand", "Gets consent before posting any student photo", "Builds the SCOM community online"] },
];

export const ethics: { rule: string; detail?: string[] }[] = [
  { rule: "Make sure Contact Persons / Leaders are Bonafide JIL.", detail: ["If not from JIL, they must be intentionally discipled and mentored by CYN Leaders."] },
  {
    rule: "Collaboration with other clubs.",
    detail: [
      "SCOM should be the host.",
      "If we partner, they may also take the club members you are discipling.",
      "If not, ask your pastor for approval.",
    ],
  },
  { rule: "SCOM Team Members should set an example in academic excellence and possess integrity in class attendance." },
  { rule: "The SCOM Core Team should be approved by the JIL Local Church Pastor." },
  { rule: "SCOM should abide by school regulations.", detail: ["The SCOM Core Team should not make any decisions that could hurt the reputation of JIL."] },
  { rule: "SCOM Core Team and clothing etiquette." },
];
