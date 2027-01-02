export const name="coda-logo-light";
export const id="dl_254b5a3269644cd08816";
export const url=new URL("../icons/brands/logos/coda-logo/coda-logo-light.svg?v=3e0a5170f32b78056e09e3da959ff7dd497f5a0e6d47f24a14abc287cbf479ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
