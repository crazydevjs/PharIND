/** Width and height of each carton picture in /public/studio/cut. */
export const CUTS = {
  "toux-lozenges": [640, 377],
  "toux-syrup": [555, 639],
  alozol: [640, 398],
  "coldex-tablets": [640, 311],
  "coldex-syrup": [559, 640],
  "pharlumi-20": [640, 461],
  "pharlumi-40": [640, 457],
  "pharlumi-80": [640, 465],
  "xylomex-005": [577, 640],
  "xylomex-01": [577, 640],
  "vericlav-tablets": [640, 367],
  "vericlav-susp-100": [640, 544],
  "vericlav-susp-250": [640, 541],
  "vericlav-injection": [617, 640],
  pharsunate: [640, 581],
  "paradik-forte": [640, 468],
  paradik: [640, 467],
  coolex: [556, 640],
} as const satisfies Record<string, readonly [number, number]>;

export type CartonId = keyof typeof CUTS;
