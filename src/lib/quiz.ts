export type QuestionId =
  | "feeling"
  | "why_open"
  | "main_platform"
  | "topics"
  | "would_try"
  | "one_change";

type QuestionBase = { id: QuestionId; text: string };

export type Question =
  | (QuestionBase & { type: "single"; options: string[] })
  | (QuestionBase & { type: "multi"; options: string[]; max?: number })
  | (QuestionBase & { type: "open"; placeholder: string });

export type Answers = Partial<Record<QuestionId, string | string[]>>;

export const QUESTIONS: Question[] = [
  {
    id: "feeling",
    type: "single",
    text: "How do you feel about social media right now?",
    options: [
      "It drains me",
      "I doomscroll and hate it",
      "Too much fake, AI content",
      "I can't really be myself on it",
      "I still love it",
    ],
  },
  {
    id: "why_open",
    type: "single",
    text: "What actually makes you open a social app?",
    options: [
      "For my interests and hobbies",
      "To talk to people like me",
      "To kill time",
      "For news",
      "Honestly, not sure anymore",
    ],
  },
  {
    id: "main_platform",
    type: "multi",
    max: 3,
    text: "Which platforms do you use the most? Pick up to 3.",
    options: ["TikTok", "Instagram", "X", "Reddit", "Facebook", "YouTube", "Something else"],
  },
  {
    id: "topics",
    type: "multi",
    text: "Which topics would you want your own room for?",
    options: [
      "Tech",
      "Lifestyle",
      "Love & Dating",
      "Gaming",
      "Film & Photo",
      "Health",
      "Money",
      "News",
      "Outskirts",
    ],
  },
  {
    id: "would_try",
    type: "single",
    text: "No algorithm, no real name required. Would you try it?",
    options: ["Yes, count me in", "Maybe, show me more", "Probably not"],
  },
  {
    id: "one_change",
    type: "open",
    text: "One thing you would change about social media today?",
    placeholder: "Say whatever you want. This is optional.",
  },
];
