export const name="water-bottle-large";
export const id="dl_84acfbf0cf8f4697560e";
export const url=new URL("../icons/food-drink/drinks/water-bottle-large/water-bottle-large.svg?v=8d389f86840870478bbb04b7fd9081ad4b90545c95802e328c345f81a99d1810",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
