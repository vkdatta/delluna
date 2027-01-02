export const name="total-dissolved-solids-fill";
export const id="dl_03148834b34739139e9d";
export const url=new URL("../icons/health-medical/science-lab/total-dissolved-solids/total-dissolved-solids-fill.svg?v=e2d976efe145a6c06cd4e6b4c8b216b2a72a7ed0726afc1e0e017db54529d2d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
