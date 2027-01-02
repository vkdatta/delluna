export const name="household-supplies";
export const id="dl_62a978d003979f265b19";
export const url=new URL("../icons/smart-home/appliances-kitchen/household-supplies/household-supplies.svg?v=fadb7916b86f2ec4661e40483cd4a4131dbf44446a8d661e050f6f8026e9fbff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
