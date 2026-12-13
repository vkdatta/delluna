export const name="number-square-three-bold";
export const id="dl_b4551b19875048c1a6c3";
export const url=new URL("../icons/math/numbers/number-square-three/number-square-three-bold.svg?v=6584bb0e56eacf850f65e7799d8d7762f550155a8f9f0538cccdb355daa4b43b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
