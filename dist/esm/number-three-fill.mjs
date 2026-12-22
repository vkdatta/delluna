export const name="number-three-fill";
export const id="dl_2c3b5e8a63ca413db39e";
export const url=new URL("../icons/math/numbers/number-three/number-three-fill.svg?v=62d7690b8faf2733e7beaa9228b922e60e02a0021ee9812c774105e20bc69bab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
