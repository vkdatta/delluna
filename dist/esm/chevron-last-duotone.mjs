export const name="chevron-last-duotone";
export const id="dl_88b53ff2dfc542e689e6";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-last/chevron-last-duotone.svg?v=f007b64f2577b9aa2a0c31a1f6bf33174a3598941c48ba052b1e6c9295843712",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
