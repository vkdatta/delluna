export const name="star_border";
export const id="dl_a2e368921f40c20b11cf";
export const url=new URL("../icons/symbols/ratings-favorites/star_border/star_border.svg?v=1d06d2713122ba1788e36e686b467fa1701281958ddfbccca7547698d4720670",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
