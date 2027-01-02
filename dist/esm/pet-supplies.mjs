export const name="pet-supplies";
export const id="dl_f34f5c802bac7b641db3";
export const url=new URL("../icons/nature/animals-insects/pet-supplies/pet-supplies.svg?v=0d74433e5213c15fc9a3916a6bba95f91d025191d202257d3e1eff696f38c1cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
