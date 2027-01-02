export const name="cool-to-dry";
export const id="dl_22b94b1da0ef4c72a349";
export const url=new URL("../icons/smart-home/climate-hvac/cool-to-dry/cool-to-dry.svg?v=ec35c638b088487ccd32eee675c3fdae81f153cd2ee63bf7a89ed60640e5fd32",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
