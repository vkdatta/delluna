export const name="microsoft-outlook-logo-duotone";
export const id="dl_2621ae5e65034bb081cf";
export const url=new URL("../icons/brands/logos/microsoft-outlook-logo/microsoft-outlook-logo-duotone.svg?v=713dd31dedb3cca2537c9f5fa50405290e7c40998df73d4b99f28747f2b5af70",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
