export const name="bubbles";
export const id="dl_fe9e6420b43c48609b5d";
export const url=new URL("../icons/shapes/basic-shapes/bubbles/bubbles.svg?v=36e88c4af09377301d7bd21aacc04d69bce7c132d386e0bc4a6ec480c109fb52",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
