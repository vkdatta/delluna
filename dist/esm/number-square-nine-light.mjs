export const name="number-square-nine-light";
export const id="dl_de8ceffdf7b34907a9e6";
export const url=new URL("../icons/math/numbers/number-square-nine/number-square-nine-light.svg?v=bc17c4fe19f6e3a703576205a5501cb83e8eef4deca5647790bf4e11de102af9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
