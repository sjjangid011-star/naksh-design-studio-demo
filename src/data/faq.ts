export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    id: "timeline",
    question: "How long does design and interior execution take?",
    answer:
      "2D layouts and 3D views typically take 3 to 6 weeks depending on the size of the home and revision rounds. On-site execution takes 8 to 14 weeks for most 2BHK and 3BHK apartments once drawings and materials are signed off.",
  },
  {
    id: "budget",
    question: "How are budgets structured before work starts?",
    answer:
      "After the 2D layout is frozen, we prepare a line-by-line bill of quantities covering civil work, modular units, hardware, electrical, ceiling, and painting. Costs are tied to specified materials so you can adjust finishes before committing.",
  },
  {
    id: "vastu",
    question: "Do you plan layouts around Vastu requirements?",
    answer:
      "Yes. Share your Vastu priorities during the consultation, and we factor kitchen orientation, mandir placement, bed direction, and entrance flow directly into the first 2D layout options.",
  },
  {
    id: "outside-city",
    question: "Do you take projects outside your main studio city?",
    answer:
      "2D design and 3D visualisation packages are available across India using accurate builder plans or local site measurements. Turnkey construction depends on site location and scope—message us with your city to confirm.",
  },
];
