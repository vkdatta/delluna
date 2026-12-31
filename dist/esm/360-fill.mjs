export const name="360-fill";
export const id="dl_c4aa7a358f674ebd90ee";
export const url=new URL("../icons/math/numbers/360/360-fill.svg?v=5f6834d86ff6900f05ba5951e32e281e6bd1e0f3cc095117b8e8cda3221b2f9d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
