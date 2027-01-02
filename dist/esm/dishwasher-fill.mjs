export const name="dishwasher-fill";
export const id="dl_7b57af526ef1be34a8a4";
export const url=new URL("../icons/smart-home/appliances-kitchen/dishwasher/dishwasher-fill.svg?v=bb6553c00d4379514859d74e1de6199a255422b30907c226198610d978c77c90",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
