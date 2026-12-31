export const name="faders-horizontal";
export const id="dl_e2ae4edb65e54c07baa0";
export const url=new URL("../icons/ui/selection-controls/faders-horizontal/faders-horizontal.svg?v=9d821bb567dd1f1a467e054160b2fd390a6c7ec46961914127538d4e92540326",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
