/** Width and height of every picture in /public/photos (each also has a small "-s" version). */
export const PHOTOS = {
  toux2: [1680, 900],
  alozol: [1680, 900],
  dosage: [1680, 900],
  pharlumi1: [1680, 900],
  pharsunate1: [1680, 900],
  xylomex1: [1680, 900],
  vericlav: [1200, 800],
  paradik2: [1200, 600],
  coolex: [1680, 900],
  lab: [1002, 1332],
  family: [1921, 1208],
  dose: [1921, 1208],
  about: [1920, 700],
  know: [1920, 700],
  facilities: [1920, 700],
  research: [800, 969],
} as const satisfies Record<string, readonly [number, number]>;

export type PhotoId = keyof typeof PHOTOS;
