export const name="microsoft-outlook-logo-fill";
export const id="dl_54a537271af64549afd4";
export const url=new URL("../icons/brands/logos/microsoft-outlook-logo/microsoft-outlook-logo-fill.svg?v=307310f45346acc1820b3ee44f03d592929b2d222ccde45579cf34fc278bf0af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
