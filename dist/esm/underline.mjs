export const name="underline";
export const id="dl_d990962978f0468aa298";
export const url=new URL("../icons/text-editing/formatting/underline/underline.svg?v=01739d00f43db2321ba2e9153747348368d73b454b39f50afdfe44f29e7ebae8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
