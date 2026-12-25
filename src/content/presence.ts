/** Countries highlighted on the current site's map. `at` is [longitude, latitude] of the route's end point. */
export const REGIONS = [
  {
    name: "Africa",
    countries: [
      { iso: "MR", name: "Mauritania", at: [-10.5, 19.5] },
      { iso: "GN", name: "Guinea", at: [-10.9, 10.6] },
      { iso: "CI", name: "Ivory Coast", at: [-5.6, 7.5] },
      { iso: "GH", name: "Ghana", at: [-1.2, 7.9] },
      { iso: "TG", name: "Togo", at: [0.95, 8.6] },
      { iso: "BJ", name: "Benin", at: [2.3, 9.6] },
      { iso: "NE", name: "Niger", at: [9.4, 17.4] },
      { iso: "GA", name: "Gabon", at: [11.7, -0.6] },
      { iso: "CG", name: "Congo", at: [15.2, -0.8] },
      { iso: "SS", name: "South Sudan", at: [30.2, 7.3] },
      { iso: "UG", name: "Uganda", at: [32.4, 1.3] },
      { iso: "MZ", name: "Mozambique", at: [35.6, -17.3] },
    ],
  },
  {
    name: "Asia",
    countries: [
      { iso: "IN", name: "India", at: [72.88, 19.07] },
      { iso: "KH", name: "Cambodia", at: [104.9, 12.7] },
      { iso: "PH", name: "Philippines", at: [121.6, 15.4] },
    ],
  },
  { name: "Europe", countries: [{ iso: "FR", name: "France", at: [2.4, 46.6] }] },
  { name: "South America", countries: [{ iso: "BR", name: "Brazil", at: [-51.5, -11] }] },
] as const;

export const MUMBAI = [72.88, 19.07] as const;
export const COUNTRY_COUNT = REGIONS.reduce((n, r) => n + r.countries.length, 0);
export const AFRICA_COUNT = REGIONS[0].countries.length;
