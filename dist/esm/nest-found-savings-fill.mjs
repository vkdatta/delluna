export const name="nest-found-savings-fill";
export const id="dl_b7cf3a3293e35996fd5c";
export const url=new URL("../icons/smart-home/nest-devices/nest-found-savings/nest-found-savings-fill.svg?v=8178ae2226ec8af7369ed7dc4b0d040e877a0e24be1928af67604049f17410a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
