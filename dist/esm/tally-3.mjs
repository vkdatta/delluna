export const name="tally-3";
export const id="dl_0db9c3d735a5499797db";
export const url=new URL("../icons/math/numbers/tally-3/tally-3.svg?v=3d4bfe74b4a25429bfd01fad202f1a7d34a60ff27fe876b97851cb6162b3fe00",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
