export const name="stacks";
export const id="dl_1f218b1354001743af8b";
export const url=new URL("../icons/ui/layout-panels/stacks/stacks.svg?v=ff9735b15e57015057839e6096c8bf384c3d8549a98f9413df307d89126c9222",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
