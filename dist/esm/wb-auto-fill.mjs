export const name="wb-auto-fill";
export const id="dl_9521b97231addeca450e";
export const url=new URL("../icons/media/image-editing/wb-auto/wb-auto-fill.svg?v=c1720ab607b88e90397c6e261c84c131093a45d4c2c0d4e04a8d1300265b0d39",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
