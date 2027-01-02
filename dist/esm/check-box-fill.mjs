export const name="check-box-fill";
export const id="dl_c2746d0fa0a8b1642348";
export const url=new URL("../icons/ui/selection-controls/check-box/check-box-fill.svg?v=aed87092400edec3a1b091a2c274709c7ec043a725f3046e9533bc0df39c7118",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
