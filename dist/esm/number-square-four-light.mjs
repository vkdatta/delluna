export const name="number-square-four-light";
export const id="dl_de25a7984a3741819e67";
export const url=new URL("../icons/math/numbers/number-square-four/number-square-four-light.svg?v=b1965206ae711cb0483ab14134dc256abc1e7f7852fea371a0c3752fc8c6303e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
