export const name="heart-light";
export const id="dl_2326bf6d572441c1aaaa";
export const url=new URL("../icons/symbols/ratings-favorites/heart/heart-light.svg?v=31da0cda5c912f82683da466b76161b244275d34ac28b9099222925951df8b0c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
