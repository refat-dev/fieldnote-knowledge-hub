/**
 * Photography — free images from Unsplash (https://unsplash.com/license),
 * served by the Unsplash CDN. `by` = photographer's Unsplash username
 * (credited in the README). Replace the ids to use your own photos.
 */
export type Photo = { id: string; alt: string; by: string };
const p = (id: string, alt: string, by: string): Photo => ({ id, alt, by });

/** Sized, auto-format (WebP/AVIF) CDN URL. */
export const photoUrl = (img: Photo, w: number, h?: number) =>
  `https://images.unsplash.com/photo-${img.id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=75`;

export const heroPhoto = p("1675116731363-c17d957f3444", "Green field with wind turbines on the horizon", "zacwolff");

/** Guide cover photos, keyed by guide slug. */
export const guidePhotos: Record<string, Photo> = {
  "cut-food-waste": p("1543352632-5a4b24e4d2a6", "Glass containers filled with rice, corn and other staples", "ellaolsson"),
  "ethical-investing-101": p("1579621970563-ebec7560ff3e", "Green plant growing from a pile of coins", "micheile"),
  "green-grants-guide": p("1633158829875-e5316a358c6f", "Glass jar of coins with a small plant", "towfiqu999999"),
  "heat-pumps-explained": p("1583345237708-add35a664d77", "Modern energy-efficient house", "giorgiotrovato"),
  "home-solar-basics": p("1624397640148-949b1732bb0a", "Installer fitting a solar panel on a roof", "wmmead"),
  "insulation-priorities": p("1553969536-e9b839932f42", "Bare timber loft space ready for insulation", "herrherrmann"),
  "low-carbon-commuting": p("1584278140365-2ab8bff2be82", "Woman cycling to work on a city road", "micheile"),
  "rail-holidays": p("1603270504031-4344a08b28b6", "Waterfall and forest seen through a train window", "walking_abby"),
  "repair-before-replace": p("1562615193-cbeef074a501", "Close-up of a bicycle gear set being repaired", "tecreate"),
  "seasonal-eating-guide": p("1488459716781-31db52582fe9", "Seasonal fruit at a market stall", "ja_ma"),
};

/** Topic photos, keyed by topic key. */
export const topicPhotos: Record<string, Photo> = {
  energy: p("1508791290064-c27cc1ef7a9a", "Wind turbines on a green field", "publicpowerorg"),
  food: p("1566385101042-1a0aa0c1268c", "Variety of fresh vegetables", "chantalgarnier"),
  home: p("1560185127-6ed189bf02f4", "Bright, calm living room", "fromitaly"),
  travel: p("1630654171150-759544aa60d5", "Green countryside seen on a slow journey", "alexanderbagno"),
  money: p("1579621970795-87facc2f976d", "Green plant in a clear glass vase", "micheile"),
};
