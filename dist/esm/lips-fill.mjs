export const name="lips-fill";
export const id="dl_e4392a1fc28d59b31cbe";
export const url=new URL("../icons/health-medical/anatomy-specialties/lips/lips-fill.svg?v=a3db11ae216c71621d3e037d8fa96affa0057a31360e89003db50168fe530ca0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
