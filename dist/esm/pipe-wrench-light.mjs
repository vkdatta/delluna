export const name="pipe-wrench-light";
export const id="dl_44b157fe813b4d8c9290";
export const url=new URL("../icons/tools-energy/hand-tools/pipe-wrench/pipe-wrench-light.svg?v=beab9365121f961674b92238d9e145d09bf368e5a26ee308f3682de2cf289da3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
