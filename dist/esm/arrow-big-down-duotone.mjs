export const name="arrow-big-down-duotone";
export const id="dl_a8b349c76782457587b2";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-down/arrow-big-down-duotone.svg?v=920a6af8ae0b1cd2c4ced7a65d8b8d5c1652da488dad9fc7cc1f5e966877f44f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
