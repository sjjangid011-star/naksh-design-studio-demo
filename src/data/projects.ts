export interface ConceptProject {
  id: string;
  title: string;
  propertyType: string;
  areaSqFt: number;
  scope: string;
  summary: string;
  specs: Array<{ label: string; value: string }>;
  imageKey: "project01" | "project02" | "project03" | "project04";
}

const formatArea = (sqFt: number) =>
  `${new Intl.NumberFormat("en-IN").format(sqFt)} sq ft`;

export const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    id: "2bhk-residence",
    title: "2BHK Apartment",
    propertyType: "2BHK apartment",
    areaSqFt: 1080,
    scope: "2D + 3D + Turnkey",
    summary:
      "Compact apartment layout planned with built-in dining storage, pale vitrified stone flooring, and warm walnut veneer.",
    specs: [
      { label: "Typology", value: "2BHK apartment" },
      { label: "Built-up area", value: formatArea(1080) },
      { label: "Scope", value: "2D + 3D + Turnkey" },
      { label: "Status", value: "Concept visualisation" },
    ],
    imageKey: "project01",
  },
  {
    id: "3bhk-apartment",
    title: "3BHK Apartment",
    propertyType: "3BHK apartment",
    areaSqFt: 1450,
    scope: "Design + 3D",
    summary:
      "Open living and dining room with sliding cane partitions, full-height storage walls, and detailed lighting and electrical plans.",
    specs: [
      { label: "Typology", value: "3BHK apartment" },
      { label: "Built-up area", value: formatArea(1450) },
      { label: "Scope", value: "Design + 3D" },
      { label: "Status", value: "Concept visualisation" },
    ],
    imageKey: "project02",
  },
  {
    id: "villa-living-area",
    title: "Villa Living Space",
    propertyType: "Independent villa",
    areaSqFt: 2600,
    scope: "2D + 3D + Civil",
    summary:
      "Ground-floor living and veranda transition anchored by lime-washed walls, a teak media wall, and matte Kota flooring.",
    specs: [
      { label: "Typology", value: "Independent villa" },
      { label: "Built-up area", value: formatArea(2600) },
      { label: "Scope", value: "2D + 3D + Civil" },
      { label: "Status", value: "Concept visualisation" },
    ],
    imageKey: "project03",
  },
  {
    id: "home-office-study",
    title: "Home Office & Study",
    propertyType: "Study conversion",
    areaSqFt: 240,
    scope: "2D + Carpentry",
    summary:
      "Quiet workroom converted from a spare bedroom, with a dual-person timber desk, closed filing overhead, and daylight glare control.",
    specs: [
      { label: "Typology", value: "Spare room study" },
      { label: "Built-up area", value: formatArea(240) },
      { label: "Scope", value: "2D + Carpentry" },
      { label: "Status", value: "Concept visualisation" },
    ],
    imageKey: "project04",
  },
];

export function formatProjectSpecLine(project: ConceptProject): string {
  return `${project.propertyType} · ${formatArea(project.areaSqFt)} · ${project.scope}`;
}
