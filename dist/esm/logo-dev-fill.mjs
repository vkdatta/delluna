export const name="logo-dev-fill";
export const id="dl_7ee934188293fc7f3237";
export const url=new URL("../icons/brands/logos/logo-dev/logo-dev-fill.svg?v=ab637cbcc3015becb1bab684b855fa9b0beedc03a2478dc5a3a34d7fbc47df18",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
