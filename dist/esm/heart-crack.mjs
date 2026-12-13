export const name="heart-crack";
export const id="dl_89dd663eccc44f4c8fd0";
export const url=new URL("../icons/symbols/ratings-favorites/heart-crack/heart-crack.svg?v=2979d01147a85e3309c15ee0f696f6c556ef47883cbf6600faf7d42bdfbcb256",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
