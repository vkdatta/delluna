export const name="straighten-fill";
export const id="dl_2ed8e19ecfc56b6e11f1";
export const url=new URL("../icons/tools-energy/hand-tools/straighten/straighten-fill.svg?v=775aff240fe0b85e534f251581b686534f2042b03d0eb6f8bac8611d009291f4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
