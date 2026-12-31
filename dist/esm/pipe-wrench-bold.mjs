export const name="pipe-wrench-bold";
export const id="dl_57d19e15885f41a09dc8";
export const url=new URL("../icons/tools-energy/hand-tools/pipe-wrench/pipe-wrench-bold.svg?v=d749a159eaccbd4c88abcb29b00c1200051e711f5f26da6a1e0b9e81f39f4ff0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
