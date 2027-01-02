export const name="pet-supplies-fill";
export const id="dl_5a1f3f1ab7ce1699885f";
export const url=new URL("../icons/nature/animals-insects/pet-supplies/pet-supplies-fill.svg?v=e3d87b60473fed39cfbb3dd9d747aa71c3f4817bda48088cc9615ec908573342",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
