export const name="glass-water";
export const id="dl_f4b4ebe939d74985b05e";
export const url=new URL("../icons/food-drink/drinks/glass-water/glass-water.svg?v=4663b9fc29eecc58c224ce10ae996913b57d6082a1da81d5335dad26bc45829a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
