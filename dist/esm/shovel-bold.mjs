export const name="shovel-bold";
export const id="dl_0e85054c365ce14c3e6a";
export const url=new URL("../icons/tools-energy/hand-tools/shovel/shovel-bold.svg?v=5d8bc5164620502f14b895c8633b3cdb6823e1eb6081a6366abc75e00163c173",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
