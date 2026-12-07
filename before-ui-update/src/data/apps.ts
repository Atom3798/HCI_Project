import type { IconName } from "../components/Icon";

/** App menu rows. `y` and `labelY` are uneven in Figma; keep them as they are. */
export const apps = [
  { slug: "canvas", name: "Canvas", icon: "graduation-cap", y: 49, labelY: 56 },
  { slug: "outlook", name: "Outlook email", icon: "mail", y: 92, labelY: 99 },
  { slug: "gateway", name: "SF State Gateway", icon: "grid", y: 135, labelY: 144 },
  { slug: "student-center", name: "Student Center", icon: "user", y: 180, labelY: 187 },
  { slug: "zoom", name: "Zoom", icon: "video", y: 225, labelY: 232 },
  { slug: "library", name: "Library", icon: "book", y: 268, labelY: 275 },
] as const satisfies { slug: string; name: string; icon: IconName; y: number; labelY: number }[];

export type AppSlug = (typeof apps)[number]["slug"];

export const courses = [
  { y: 230, stripe: "#3373d9", title: "CSC 648 · Software Engineering", subtitle: "Milestone 3 due Fri, Nov 7" },
  { y: 280, stripe: "#d97333", title: "DES 300 · UX Design", subtitle: "2 new announcements" },
  { y: 330, stripe: "#33a673", title: "MATH 226 · Calculus I", subtitle: "Quiz 4 graded: 92%" },
];

export const emails = [
  { y: 230, dotY: 12, weight: 600, sender: "SF State ITS", subject: "New sign-in approved", time: "12:14 PM" },
  { y: 280, dotY: 12, weight: 600, sender: "Prof. Nguyen", subject: "CSC 648: team meeting moved", time: "10:02 AM" },
  { y: 330, dotY: 11, weight: 500, sender: "Financial Aid", subject: "Your spring aid offer is ready", time: "Yesterday" },
];

export const quickLinks = [
  { x: 16, y: 230, titleX: 17, title: "Class schedule", subtitle: "Spring 2027" },
  { x: 129, y: 230, titleX: 16, title: "Registration", subtitle: "Opens Nov 18" },
  { x: 16, y: 292, titleX: 17, title: "Financial aid", subtitle: "Offer ready" },
  { x: 129, y: 292, titleX: 16, title: "Student account", subtitle: "Balance $0.00" },
];

export const studentInfo = [
  { y: 230, label: "Enrollment appointment", labelWidth: 89, value: "Nov 18, 9:00 AM", positive: false },
  { y: 268, label: "Account balance", value: "$0.00", positive: false },
  { y: 306, label: "Holds", value: "None", positive: true },
  { y: 344, label: "Units enrolled", value: "12 units · 4 classes", positive: false },
];

export const meetings = [
  { y: 230, title: "CSC 648 Lecture", time: "Today · 2:00 PM", join: true },
  { y: 280, title: "Office hours · Prof. Nguyen", time: "Wed · 11:00 AM", join: false },
  { y: 330, title: "UX study group", time: "Thu · 6:00 PM", join: false },
];

export const loans = [
  { y: 270, title: "Don’t Make Me Think", due: "Due Nov 20" },
  // 122 in Figma. The browser needs 122.97 to cut it at the same letter: "The Design of Everyd…"
  { y: 314, title: "The Design of Everyday Things", titleWidth: 123, due: "Due Dec 2" },
];
