export const name="moon-stars-fill";
export const id="dl_fae15bbdbf3b49128d47";
export const url=new URL("../icons/nature/weather/moon-stars/moon-stars-fill.svg?v=563b9bf40751cc1749790d32f28499501fa6432cefce38648d7ba6d86f1cef14",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
