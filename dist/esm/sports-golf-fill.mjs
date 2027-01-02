export const name="sports-golf-fill";
export const id="dl_e3d3550a8a80ac13cc68";
export const url=new URL("../icons/leisure/sports/sports-golf/sports-golf-fill.svg?v=70558a291111d5e0bac9cb81c01743c7388e697b2ed5207fa007cabe47611a1d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
