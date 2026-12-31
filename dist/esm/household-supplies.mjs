export const name="household-supplies";
export const id="dl_62a978d003979f265b19";
export const url=new URL("../icons/smart-home/appliances-kitchen/household-supplies/household-supplies.svg?v=9135a33e131bd12bf967a8862ff63bf07112ed2efeca22f86821950e0ecbac4c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
