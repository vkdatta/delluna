export const name="bird-light";
export const id="dl_f77255d827a44f9bb2bd";
export const url=new URL("../icons/nature/animals-insects/bird/bird-light.svg?v=ed90a85a6e2d07b4f6c6a6bc2a4e0f8ea1c3aed1e0c55d88bdf62e19228c6c31",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
