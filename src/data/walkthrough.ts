export const WALKTHROUGH_TRANSITION_MS = 600;
export const WALKTHROUGH_TRANSITION_EASING = "cubic-bezier(0.65, 0, 0.35, 1)";

export interface WalkthroughStop {
  index: number;
  code: string;
  room: string;
  heading: string;
  line: string;
  imageKey:
    | "walkthrough01"
    | "walkthrough02"
    | "walkthrough03"
    | "walkthrough04"
    | "walkthrough05"
    | "walkthrough06";
  isCtaStop?: boolean;
  minimapHighlight: {
    x: number;
    y: number;
    w: number;
    h: number;
  };
  // 3D dollhouse camera coordinates (x, y, z)
  cameraPos: [number, number, number];
  lookAt: [number, number, number];
  roomCenter: [number, number, number];
}

export const WALKTHROUGH_STOPS: WalkthroughStop[] = [
  {
    index: 0,
    code: "01 / 06",
    room: "Entrance",
    heading: "Entrance and foyer",
    line: "Shoe storage, a console and a clear first view of the home.",
    imageKey: "walkthrough01",
    minimapHighlight: { x: 10, y: 12, w: 28, h: 26 },
    cameraPos: [-1.85, 4.05, 6.45],
    lookAt: [-3.55, 0.52, 2.15],
    roomCenter: [-3.4, 0, 2.2],
  },
  {
    index: 1,
    code: "02 / 06",
    room: "Living and dining",
    heading: "Living and dining",
    line: "One open space, planned around seating, TV wall and daylight.",
    imageKey: "walkthrough02",
    minimapHighlight: { x: 38, y: 12, w: 50, h: 42 },
    cameraPos: [1.55, 5.35, 6.85],
    lookAt: [1.35, 0.45, 1.45],
    roomCenter: [1.4, 0, 1.6],
  },
  {
    index: 2,
    code: "03 / 06",
    room: "Pooja",
    heading: "Pooja unit",
    line: "A compact mandir unit placed with Vastu preferences in mind.",
    imageKey: "walkthrough03",
    minimapHighlight: { x: 64, y: 54, w: 24, h: 20 },
    cameraPos: [4.05, 3.15, 1.55],
    lookAt: [4.15, 0.68, -1.75],
    roomCenter: [4.1, 0, -1.6],
  },
  {
    index: 3,
    code: "04 / 06",
    room: "Kitchen",
    heading: "Modular kitchen",
    line: "Storage-first layout with a chimney, hob and wet/dry zones.",
    imageKey: "walkthrough04",
    minimapHighlight: { x: 10, y: 38, w: 28, h: 36 },
    cameraPos: [-3.4, 4.75, -5.65],
    lookAt: [-3.4, 0.52, -1.55],
    roomCenter: [-3.4, 0, -1.7],
  },
  {
    index: 4,
    code: "05 / 06",
    room: "Master bedroom",
    heading: "Master bedroom",
    line: "Wardrobe wall, headboard panel and layered lighting.",
    imageKey: "walkthrough05",
    minimapHighlight: { x: 38, y: 54, w: 26, h: 34 },
    cameraPos: [3.75, 4.85, -2.15],
    lookAt: [-0.15, 0.45, -2.2],
    roomCenter: [0.1, 0, -2.2],
  },
  {
    index: 5,
    code: "06 / 06",
    room: "Next step",
    heading: "Plan yours",
    line: "Bring your floor plan and requirements to a consultation.",
    imageKey: "walkthrough06",
    isCtaStop: true,
    minimapHighlight: { x: 10, y: 12, w: 78, h: 76 },
    cameraPos: [0.0, 11.4, 12.0],
    lookAt: [0, 0.2, 0.0],
    roomCenter: [0, 0, 0],
  },
];
