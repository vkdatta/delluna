export const name="beer-off";
export const id="dl_28e10f9ef4f74d0791cc";
export const url=new URL("../icons/food-drink/drinks/beer-off/beer-off.svg?v=e241b581427c6dfaa3c84b59392976f546074822e3704508bc56dc267f0904f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
