export const name="padding-fill";
export const id="dl_aec0475c92f492273c27";
export const url=new URL("../icons/ui/layout-panels/padding/padding-fill.svg?v=40d2ee73cbdf50aed37912266fa120c9a70a864aba3f4bf738e57396fefd595b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
