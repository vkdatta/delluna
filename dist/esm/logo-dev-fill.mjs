export const name="logo-dev-fill";
export const id="dl_7ee934188293fc7f3237";
export const url=new URL("../icons/brands/logos/logo-dev/logo-dev-fill.svg?v=f5a81213b229d8c5c3e9a2477d728ff1ee282abc3b47c8302c6529d9fab8e073",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
