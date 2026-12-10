export interface ServiceDetail {
  number: string;
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  imageKey: "service2d" | "service3d" | "serviceConstruction";
  specs: Array<{ label: string; value: string }>;
}

export const SERVICES: ServiceDetail[] = [
  {
    number: "01",
    id: "2d-design",
    title: "2D design",
    shortDescription:
      "Dimensioned furniture, electrical, plumbing, and false ceiling layouts so every contractor works off the same drawing.",
    longDescription:
      "Every build starts on paper. We measure the site, resolve circulation and storage, and issue complete dimensioned working drawings before any material is ordered.",
    imageKey: "service2d",
    specs: [
      {
        label: "What you get",
        value:
          "Space planning, furniture layouts, electrical and plumbing layouts, civil demolition and masonry drawings, carpentry elevations.",
      },
      {
        label: "Typical timeline",
        value: "2 to 3 weeks for a 2BHK or 3BHK home, depending on revisions.",
      },
      {
        label: "What we need from you",
        value:
          "Builder floor plan or site access for measurement, family requirements, and Vastu preferences if any.",
      },
    ],
  },
  {
    number: "02",
    id: "3d-design",
    title: "3D design",
    shortDescription:
      "Realistic room views, lighting mood checks, and material boards so you sign off on colours and proportions before execution.",
    longDescription:
      "See every wall, veneer grain, stone joint, and light fixture in proportion before site work begins. Revisions happen on screen rather than after tiling or carpentry is installed.",
    imageKey: "service3d",
    specs: [
      {
        label: "What you get",
        value:
          "Realistic 3D renders, walkthrough video, laminate and veneer palette, stone and tile schedule, two rounds of revisions before execution.",
      },
      {
        label: "Typical timeline",
        value: "2 to 4 weeks alongside or right after 2D sign-off.",
      },
      {
        label: "What we need from you",
        value:
          "Approved 2D furniture layout, appliance list, and reference images showing tones you prefer.",
      },
    ],
  },
  {
    number: "03",
    id: "construction",
    title: "Construction",
    shortDescription:
      "End-to-end execution across civil changes, modular carpentry, false ceiling, electrical, plumbing, painting, and site supervision.",
    longDescription:
      "One site team executes directly from the approved 2D and 3D set. We manage material procurement, weekly site checks, snag clearance, and clean handover.",
    imageKey: "serviceConstruction",
    specs: [
      {
        label: "What you get",
        value:
          "Civil and modular work, false ceiling, electrical, plumbing, carpentry, painting, flooring, furnishing, site supervision, and handover.",
      },
      {
        label: "Typical timeline",
        value: "8 to 14 weeks for a standard apartment, depending on civil scope.",
      },
      {
        label: "What we need from you",
        value:
          "Society work permissions, water and power access at site, and timely sign-offs at milestone stages.",
      },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Consultation",
    description:
      "We review your floor plan, site condition, rough scope, and timeline in an initial call or site visit.",
  },
  {
    number: "02",
    title: "2D planning",
    description:
      "We measure the rooms and prepare furniture, storage, electrical, and plumbing layouts for approval.",
  },
  {
    number: "03",
    title: "3D visualisation",
    description:
      "Every key room is rendered with actual finishes, colours, and lighting before carpentry or civil work begins.",
  },
  {
    number: "04",
    title: "Execution",
    description:
      "Civil modifications, modular and site carpentry, ceilings, wiring, and painting proceed against scheduled milestones.",
  },
  {
    number: "05",
    title: "Handover",
    description:
      "We complete a room-by-room snag check, deep clean the space, and hand over updated as-built drawings.",
  },
] as const;

export const ENGAGEMENT_MODELS = [
  {
    title: "Design only",
    description:
      "Complete 2D working drawings for electrical, plumbing, civil work, and carpentry if you already have a site contractor.",
  },
  {
    title: "Design + 3D",
    description:
      "Full 2D layout package paired with photorealistic 3D views and material schedules before you start site execution.",
  },
  {
    title: "Turnkey",
    description:
      "2D planning, 3D visuals, material procurement, site labour, supervision, and final handover under one point of contact.",
  },
] as const;

export const SPACE_CATEGORIES = {
  homes: ["Apartments (1BHK to 4BHK)", "Villas", "Independent floors"],
  commercial: ["Offices", "Retail stores", "Clinics and studios"],
  specialities: [
    "Modular kitchens",
    "Wardrobes",
    "Pooja units",
    "TV units",
    "False ceilings",
  ],
} as const;
